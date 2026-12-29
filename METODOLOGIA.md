# Metodologia e premissas

**Modelo vigente:** projeção determinística anual em moeda constante.

- Acumulação: `P[t+1] = P[t] × (1 + retorno_real) + aporte_anual`, aporte ao final do ano.
- Déficit permanente pós-benefícios: `max(0, gasto_anual + dívida_perpétua - renda_anual_total)`. A renda total soma INSS (12 ou 13 parcelas) e outras rendas (12 parcelas).
- Núcleo de capital: `déficit_anual / taxa_de_retirada`.
- Linha: `núcleo + folga_opcional_de_10%_do_núcleo + ponte + reserva_dívida_finita`.
- Ponte: soma anual de déficits adicionais até o início de cada renda (INSS e outras), sem desconto.
- Longevidade: `saldo[t+1] = max(0, saldo[t] × (1 + retorno_real) + renda[t] - despesas[t])`.
- Esgotamento: idade em que, pela primeira vez, renda e saldo não cobrem as despesas do ano.
- Capital até o horizonte: menor capital inicial que paga todas as despesas até a idade final. É o maior valor, entre os anos `n`, de `Σ (despesas[k] - renda[k]) / (1 + retorno_real)^(k+1)`, com `k` de 0 a `n` e mínimo zero.
- Aporte necessário: `max(0, linha - patrimônio_sem_aportes) / Σ (1 + retorno_real)^k`, com `k` de 0 aos anos até a idade alvo menos 1.
- Gasto que a Linha comporta: maior gasto anual com patrimônio >= linha, obtido por bissecção.
- Cruzamento: primeira idade inteira em que patrimônio >= linha, interpolada linearmente entre dois anos.

## Advertências
As taxas de 3%, 4% e 5% são **parâmetros de cenário**, não rentabilidades previstas nem taxas de retirada seguras universais. O cálculo da linha aproxima uma perpetuidade, enquanto a simulação de longevidade usa horizonte finito. Os métodos não são equivalentes.

As despesas de saúde já estão incluídas no gasto anual total, portanto não são somadas novamente. Dívidas finitas são modeladas à parte. Na fase de acumulação elas não são descontadas do patrimônio: o aporte informado deve ser o valor que sobra depois de pagá-las.

## Referências temáticas
- Planejar, *Guia de Melhores Práticas de Planejamento Financeiro*, processo em seis etapas.
- Planejar, *Orientações de Estudo para o Exame CFP*, versão 1/2027, módulos 3, 4 e 6.
- Planejar, *Manual de Certificação*, revisão julho de 2026.

Esses documentos não validam nem endossam as fórmulas implementadas. Consulte fontes oficiais atualizadas para regras legais.
