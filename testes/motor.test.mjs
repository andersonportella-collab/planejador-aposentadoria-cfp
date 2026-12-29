// Testes do motor de cálculo. Executar com: node --test testes/motor.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const m = vm.runInNewContext(script + `;({ computeMetricsAtAge, findCrossingAge, simulateLongevity,
  capitalAteHorizonte, aporteNecessario, gastoSuportavel, cenariosSensibilidade })`,
  { window: { addEventListener() {} }, document: {}, Intl });

// Cenário fictício
const base = {
  modoCasal: false, idadeTitular: 45, idadeSegunda: 45, idadeAlvo: 60, horizonte: 90,
  patrimonio: 800000, aporte: 60000, retorno: 0.04, gastoAnual: 150000, saudeAnual: 30000,
  dividaAnual: 12000, dividaPerpetua: false, dividaAnos: 5, inssSegunda: 0, idadeInssSegunda: 65,
  inssTitular: 4000, idadeInssTitular: 65, outraRenda: 0, idadeOutraRenda: 65,
  incluirDecimo: true, incluirFolga: true, rate: 0.04
};
const perto = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} difere de ${b}`);

test('acumulação com retorno zero', () => {
  const s = { ...base, idadeTitular: 50, patrimonio: 100000, aporte: 10000, retorno: 0 };
  perto(m.computeMetricsAtAge(s, 52, 0.04).pat, 120000);
});

test('núcleo de 120 mil por ano a 4% é 3 milhões', () => {
  perto(m.computeMetricsAtAge({ ...base, gastoAnual: 120000, inssTitular: 0 }, 60, 0.04).nucleo, 3000000);
});

test('Linha: núcleo, folga e ponte conferidos à mão', () => {
  const r = m.computeMetricsAtAge(base, 60, 0.04);
  perto(r.buracoAnual, 150000 - 4000 * 13);
  perto(r.ponte, 5 * 4000 * 13);
  perto(r.linha, 98000 / 0.04 * 1.1 + 260000);
});

test('INSS maior que o gasto zera o buraco, mas mantém a ponte', () => {
  const r = m.computeMetricsAtAge({ ...base, gastoAnual: 26000 }, 60, 0.04);
  assert.equal(r.buracoAnual, 0);
  perto(r.ponte, 5 * 26000);
});

test('aporte necessário leva o patrimônio exatamente à Linha', () => {
  const ap = m.aporteNecessario(base);
  perto(m.computeMetricsAtAge({ ...base, aporte: ap }, 60, 0.04).diff, 0);
  assert.equal(m.aporteNecessario({ ...base, idadeTitular: 60 }), null);
});

test('gasto suportável leva a Linha exatamente ao patrimônio', () => {
  const g = m.gastoSuportavel(base);
  perto(m.computeMetricsAtAge({ ...base, gastoAnual: g }, 60, 0.04).diff, 0, 1);
  assert.equal(m.gastoSuportavel({ ...base, patrimonio: 0, aporte: 0, dividaAnos: 30 }), null);
});

test('capital até o horizonte é o mínimo que não se esgota', () => {
  for (const extra of [{}, { retorno: 0 }, { gastoAnual: 40000 }, { dividaPerpetua: true },
    { modoCasal: true, inssSegunda: 1700 }, { outraRenda: 3000, idadeOutraRenda: 70 }]) {
    const s = { ...base, ...extra, idadeTitular: 60 };
    const cap = m.capitalAteHorizonte(s, s.retorno);
    assert.equal(m.simulateLongevity({ ...s, patrimonio: cap + 1 }, s.retorno).depletedAge, null);
    assert.notEqual(m.simulateLongevity({ ...s, patrimonio: cap - 1 }, s.retorno).depletedAge, null);
  }
});

test('outras rendas reduzem o buraco e entram na ponte até a idade de início', () => {
  const r = m.computeMetricsAtAge({ ...base, outraRenda: 1000, idadeOutraRenda: 63 }, 60, 0.04);
  perto(r.buracoAnual, 98000 - 12000);
  perto(r.ponte, 5 * 52000 + 3 * 12000);
  perto(r.linha, 86000 / 0.04 * 1.1 + 296000);
});

test('outras rendas já iniciadas não geram ponte própria', () => {
  const r = m.computeMetricsAtAge({ ...base, outraRenda: 1000, idadeOutraRenda: 50 }, 60, 0.04);
  perto(r.ponte, 5 * 52000);
});

test('sem despesas não há esgotamento, mesmo com patrimônio zero', () => {
  const s = { ...base, patrimonio: 0, aporte: 0, gastoAnual: 0, dividaAnual: 0 };
  assert.equal(m.simulateLongevity(s, 0.04).depletedAge, null);
});

test('sem capital, o dinheiro falta já na idade alvo', () => {
  assert.equal(m.simulateLongevity({ ...base, patrimonio: 0, aporte: 0 }, 0.04).depletedAge, 60);
});

test('sensibilidade: rótulo acompanha o valor aplicado e INSS menor piora a folga', () => {
  const c = m.cenariosSensibilidade({ ...base, aporte: 20000, gastoAnual: 6000 });
  assert.match(c[0].rotulo[0], /500/);
  assert.match(c[3].rotulo[1], /20 mil/);
  assert.ok(m.cenariosSensibilidade(base)[1].impacto < 0);
});
