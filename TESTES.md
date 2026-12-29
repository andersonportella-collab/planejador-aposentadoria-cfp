# Checklist de homologação antes da publicação

## Testes automatizados
`node --test testes/motor.test.mjs` cobre acumulação, núcleo, ponte, aporte necessário, gasto suportável, capital até o horizonte, outras rendas, esgotamento e sensibilidade.

## Interface
- [ ] Abrir no Chrome, Edge e Firefox, desktop e celular.
- [ ] Alterar cada campo numérico e slider; conferir atualização de seis KPIs, quatro gráficos e tabela.
- [ ] Alternar as três taxas, três cenários e opção sem INSS; verificar restauração.
- [ ] Imprimir em PDF; conferir se tabelas e gráficos não são cortados.
- [ ] Desconectar internet e confirmar que CDNs são dependências externas.

## Cálculo, casos independentes
- [ ] Patrimônio 100.000, retorno 0% e aporte 10.000 por 2 anos deve dar 120.000.
- [ ] Com gasto anual 120.000, INSS zero e taxa 4%, núcleo deve ser 3.000.000, antes da folga, ponte e dívida.
- [ ] Saúde anual maior que gasto total deve ser limitada ao gasto total.
- [ ] Com renda INSS superior ao gasto, déficit permanente deve ser zero, mas pode haver ponte antes dos benefícios.
- [ ] Se saldo chegar a zero na longevidade, observar que o modelo não informa dívida acumulada.
- [ ] Verificar a idade de cruzamento quando a Linha só é alcançada após os 75 anos: o algoritmo mostra "> 75 anos".

## Revisão antes de produção
- [ ] Confirmar todos os textos legais e previdenciários em fontes oficiais atuais.
- [ ] Validar fórmulas com casos de referência em planilha independente.
- [ ] Testar acessibilidade, contraste e navegação por teclado.
- [ ] Verificar que não há dados pessoais reais no HTML ou histórico Git.
- [ ] Confirmar ausência de alegação de certificação ou endosso CFP.
