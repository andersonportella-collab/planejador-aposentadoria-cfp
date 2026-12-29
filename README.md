# Planejador Financeiro: aposentadoria e investimentos

Aplicação estática educacional, em português, para explorar cenários de aposentadoria.

**Desenvolvedor:** Anderson Gonçalves Portella  
**Suporte:** [andersonportella@id.uff.br](mailto:andersonportella@id.uff.br?subject=Suporte%20-%20Planejador%20Financeiro)  
**Versão:** 1.2.0 ([histórico](CHANGELOG.md))

## Manual de uso
Clique em **Manual de uso** no topo da ferramenta ou abra o [manual em PDF](MANUAL_DE_USO.pdf).

## Executar
Abra `index.html` em um navegador com acesso à internet. O projeto utiliza Tailwind CSS, Chart.js e fontes via CDN. Para hospedar, configure GitHub Pages na raiz da branch principal.

Para usar com Streamlit: `pip install -r requirements.txt` e `streamlit run app.py`.

Para testar os cálculos (Node.js 20 ou superior): `node --test testes/motor.test.mjs`.

## Funcionalidades presentes
- Patrimônio projetado com aportes anuais ao fim do período e retorno real constante.
- Comparação de taxas hipotéticas de retirada de 3%, 4% e 5% a.a.
- Outras rendas permanentes, como previdência complementar vitalícia e aluguéis.
- Simulação de benefícios INSS informados pelo usuário, ponte até início dos pagamentos, dívidas e saúde.
- Respostas acionáveis: aporte necessário, gasto que a Linha comporta, capital para durar até o horizonte e idade em que o dinheiro acaba.
- Projeção determinística de longevidade, sensibilidade, gráficos, checklist e impressão.

## Limitações importantes
- Não há módulo de carteira por ativo, importação de extratos, indicadores Sharpe/TWR/XIRR ou otimização de investimentos. Estes são itens futuros, não funcionalidades implementadas.
- As taxas de retirada não equivalem a garantia de sustentabilidade; a linha utiliza aproximação de perpetuidade, não fluxo de caixa descontado completo.
- A ponte do INSS e as dívidas são somadas sem desconto a valor presente.
- A simulação de longevidade utiliza retorno anual constante e trunca o saldo em zero. Não mede déficit acumulado nem probabilidade de ruína.
- Outras rendas entram somadas, com uma única idade de início e sem prazo para acabar.
- Não calcula benefício INSS, impostos, elegibilidade previdenciária, inflação médica específica ou risco de sequência.
- Os campos começam zerados e os exemplos usam números fictícios. Não informe dados identificáveis de terceiros.
- Não há armazenamento em servidor no código atual. Recursos CDN fazem solicitações externas.

## Atualização anual do INSS
Os valores oficiais ficam em um único bloco do `index.html`, a constante `INSS_REF`. Quando sair a portaria do ano, atualize `ano`, `piso`, `teto` e `ato`, e deixe `proximo` como `null`. Se o ano virar sem atualização, a ferramenta avisa o usuário.

## Transparência
Projeto independente, não afiliado ou homologado pela Planejar, FPSB, INSS ou CVM. A documentação CFP foi usada apenas como referência temática, sem redistribuição dos PDFs ou uso de marca como credencial.

## Publicação
1. Revise os valores padrão e qualquer referência pessoal.
2. Execute o checklist em `TESTES.md`.
3. Envie `index.html`, `README.md`, `METODOLOGIA.md`, `TESTES.md`, `PRIVACIDADE.md`, `ROADMAP.md`, `CHANGELOG.md` e `MANUAL_DE_USO.pdf` ao repositório.
4. Em Settings > Pages, escolha Deploy from a branch, branch principal, pasta `/ (root)`.
5. Verifique o site publicado em desktop e celular.

**Licenciamento:** código sob licença MIT. Veja [LICENSE](LICENSE).
