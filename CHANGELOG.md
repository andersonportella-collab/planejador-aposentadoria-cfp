# Histórico de versões

## 1.2.0 (29/12/2026)

### Incluído
- Outras rendas permanentes, com idade de início, na Linha, na ponte e na longevidade.
- Botão "Zerar campos".
- Aviso automático quando o ano vira e os valores do INSS ainda são do ano anterior.
- Piso do INSS de 2027 (Decreto nº 13.219/2026). O teto depende de portaria.

### Alterado
- Campos começam zerados. Os resultados aparecem depois de informar idade atual, idade alvo e gasto anual.
- Exemplos substituídos por cenários completos e fictícios.

## 1.1.0 (29/12/2026)

As fórmulas da Linha do Suficiente não mudaram.

### Incluído
- Manual de uso na ferramenta e em PDF.
- Nome do desenvolvedor e e-mail de suporte.
- Seção "O que fazer com este resultado".
- Aviso quando a Linha e o teste de longevidade chegam a conclusões diferentes.
- Premissas utilizadas no relatório impresso.
- Equivalente mensal dos valores anuais e resumo fixo no celular.
- Testes automatizados do motor de cálculo e `requirements.txt`.

### Corrigido
- Resultados cortados na lateral em telas de celular.
- Idade alvo alterada durante a digitação.
- Retorno real de 0% calculado como 4%.
- Valores fora do limite trocados sem aviso.
- Rótulos cortados ou diferentes do valor calculado no gráfico de sensibilidade.
- Rolagem dupla no Streamlit.

### Alterado
- Sensibilidade: "Antecipar INSS em 5 anos" deu lugar a "INSS 20% menor", pois a antecipação mantinha o benefício intacto.
- Idade atual aceita de 18 a 75 anos e idade alvo até 75.
- Textos sobre plano de saúde na aposentadoria revisados com base em fontes da ANS.
- Réguas renomeadas para Conservadora, Intermediária e Menos conservadora.
