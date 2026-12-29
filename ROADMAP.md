# Roadmap proposto (não implementado)

## P0: correção e validação
- Substituir a Linha simplificada por fluxo de caixa anual descontado, com horizontes finitos e custos médicos separados.
- Incluir impostos e custos parametrizados, cenários de retorno variável e risco de sequência.
- Permitir várias rendas, cada uma com início, fim e reajuste próprios.
- Incluir crescimento real do plano de saúde acima da inflação.
- Criar testes automatizados de interface.
- Permitir salvar e reabrir cenários em arquivo local.

## P1: investimentos
- Cadastro local de ativos com classe, valor, custo, liquidez e tributação.
- Alocação percentual, concentração, rebalanceamento e comparação com benchmark.
- Rentabilidade TWR e XIRR a partir de fluxos datados, com tratamento de ausência de dados.
- Política de investimentos e adequação de risco informada pelo usuário.

## P2: planejamento integrado
- Orçamento e balanço patrimonial, fontes múltiplas de renda, previdência complementar.
- Comparação PGBL/VGBL parametrizada por regime tributário e legislação atualizada.
- Cenário de sobrevivência no modo Casal: renda e gastos após a morte de uma das pessoas.
- Simulações estocásticas com premissas, semente, distribuição e interpretação explícitas.
- Exportação de relatório e cenários, com consentimento e proteção de dados.
