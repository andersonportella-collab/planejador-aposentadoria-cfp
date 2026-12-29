# Metodologia e premissas

**Modelo vigente:** projeção determinística anual em moeda constante.

- Acumulação: `P[t+1] = P[t] × (1 + retorno_real) + aporte_anual`, aporte ao final do ano.
- Déficit permanente pós-benefícios: `max(0, gasto_anual + dívida_perpétua - renda_INSS_anual_combinada)`.
- Núcleo de capital: `déficit_anual / taxa_de_retirada`.
- Linha: `núcleo + folga_opcional_de_10%_do_núcleo + ponte_INSS + reserva_dívida_finita`.
- Ponte: soma anual de déficits adicionais até início dos benefícios, sem desconto.
- Longevidade: `saldo[t+1] = max(0, saldo[t] × (1 + retorno_real) + renda[t] - despesas[t])`.
- Cruzamento: primeira idade inteira em que patrimônio >= linha, interpolada linearmente entre dois anos.

## Advertências
As taxas de 3%, 4% e 5% são **parâmetros de cenário**, não rentabilidades previstas nem taxas de retirada seguras universais. O cálculo da linha aproxima uma perpetuidade, enquanto a simulação de longevidade usa horizonte finito. Os métodos não são equivalentes.

As despesas de saúde já estão incluídas no gasto anual total, portanto não são somadas novamente. Dívidas finitas são modeladas à parte.

## Referências temáticas
- Planejar, *Guia de Melhores Práticas de Planejamento Financeiro*, processo em seis etapas.
- Planejar, *Orientações de Estudo para o Exame CFP*, versão 1/2027, módulos 3, 4 e 6.
- Planejar, *Manual de Certificação*, revisão julho de 2026.

Esses documentos não validam nem endossam as fórmulas implementadas. Consulte fontes oficiais atualizadas para regras legais.
