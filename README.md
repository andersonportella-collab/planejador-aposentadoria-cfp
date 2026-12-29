# Planejador Financeiro: aposentadoria e investimentos

Aplicação estática educacional, em português, para explorar cenários de aposentadoria.

## Executar
Abra `index.html` em um navegador com acesso à internet. O projeto utiliza Tailwind CSS, Chart.js e fontes via CDN. Para hospedar, configure GitHub Pages na raiz da branch principal.

## Funcionalidades presentes
- Patrimônio projetado com aportes anuais ao fim do período e retorno real constante.
- Comparação de taxas hipotéticas de retirada de 3%, 4% e 5% a.a.
- Simulação de benefícios INSS informados pelo usuário, ponte até início dos pagamentos, dívidas e saúde.
- Projeção determinística de longevidade, sensibilidade, gráficos, checklist e impressão.

## Limitações importantes
- Não há módulo de carteira por ativo, importação de extratos, indicadores Sharpe/TWR/XIRR ou otimização de investimentos. Estes são itens futuros, não funcionalidades implementadas.
- As taxas de retirada não equivalem a garantia de sustentabilidade; a linha utiliza aproximação de perpetuidade, não fluxo de caixa descontado completo.
- A ponte do INSS e as dívidas são somadas sem desconto a valor presente.
- A simulação de longevidade utiliza retorno anual constante e trunca o saldo em zero. Não mede déficit acumulado nem probabilidade de ruína.
- Não calcula benefício INSS, impostos, elegibilidade previdenciária, inflação médica específica ou risco de sequência.
- Os valores iniciais são exemplos hipotéticos e devem ser substituídos. Não informe dados identificáveis de terceiros.
- Não há armazenamento em servidor no código atual. Recursos CDN fazem solicitações externas.

## Transparência
Projeto independente, não afiliado ou homologado pela Planejar, FPSB, INSS ou CVM. A documentação CFP foi usada apenas como referência temática, sem redistribuição dos PDFs ou uso de marca como credencial.

## Publicação
1. Revise os valores padrão e qualquer referência pessoal.
2. Execute o checklist em `TESTES.md`.
3. Envie `index.html`, `README.md`, `METODOLOGIA.md`, `TESTES.md`, `PRIVACIDADE.md` e `ROADMAP.md` ao repositório.
4. Em Settings > Pages, escolha Deploy from a branch, branch principal, pasta `/ (root)`.
5. Verifique o site publicado em desktop e celular.

**Licenciamento:** não foi atribuída licença de código. Escolha uma licença explicitamente antes de abrir o projeto a reutilização por terceiros.
