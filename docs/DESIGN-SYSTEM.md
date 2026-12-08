# NIS V3.2 — direção visual e sistema de design

## Exploração anterior à implementação

1. **Atlas industrial** — fundo azul profundo, tipografia de grande escala, linhas finas e coordenadas inspiradas em plantas industriais. Traz precisão, mas, aplicado à página inteira, corre o risco de parecer uma ferramenta técnica.
2. **Galeria editorial** — superfícies claras, grandes margens, produtos apresentados como peças independentes e contraste entre suas identidades. Dá protagonismo às marcas, mas precisa de uma linguagem unificadora para não se tornar apenas um catálogo.
3. **Fluxo em camadas** — combina abertura escura e precisa, superfícies editoriais claras e linhas que conectam etapas reais de trabalho. Cada produto conserva suas cores e seu ritmo; a informação permanece legível sem movimento.

**Escolha: fluxo em camadas.** A direção interna NIS Flux une a clareza da galeria à precisão do Atlas, demonstrando como a tecnologia organiza uma rotina. Não é uma marca comercial nem uma cópia das referências. Composições usam regras, numeração e contraste de superfície; movimento só acompanha uma mudança de estado ou explica etapas.

## Fundamentos

- Cores institucionais: azul profundo `#102033`, azul elétrico `#246BFD`, ciano `#28C7F7`, violeta `#6F5CF3`, grafite `#465468`, branco gelo `#F7FAFC`.
- Ordume: Thread `#2A6670`, Void `#13110E`, Linen `#F5F1EA`, Shuttle `#C4893A`, Warp `#6B5F54`, Canvas `#E4DFD5`. Os SVGs v2 originais não devem ser redesenhados.
- Tipografia: fontes de sistema, sem requisições externas. Escala fluida com limite, entrelinhas legíveis e linhas de texto controladas.
- Espaçamento, superfícies, bordas, sombras e duração do movimento ficam em propriedades CSS no início de `static/v3/site.css`.
- Componentes: navegação com fallback sem JS, seletor por necessidade, fluxos conceituais rotulados, apresentação editorial dos produtos, FAQ nativa e contato contextual.
- As ilustrações de fluxo não são telas reais. Contraste, foco, navegação por teclado, `prefers-reduced-motion` e conteúdo sem JS fazem parte do componente.

## Limites de identidade

Os três SVGs Ordume v2 foram incorporados anteriormente. A NIS ainda usa reconstrução aproximada, Tramita usa símbolo existente e Elotria a prévia Continuum: obter masters aprovados e validar aplicação conforme [issue #3](https://github.com/Rhichyllie/NIS_site/issues/3). Não substituir por marcas redesenhadas.

## V3.3 — estudos do hero antes da implementação

Os três estudos foram produzidos em HTML/SVG, com a mesma escala, e podem ser revistos em [fonte](design/hero-studies-v33.html) e nas capturas abaixo. São estudos de composição, não marcas novas nem interfaces dos produtos.

1. [Eixos de fluxo](evidence/v33-study-a.png): faixas paralelas e cruzamentos técnicos ao lado da chamada. Tem boa leitura, mas oferece pouca profundidade e se aproxima mais de um grafismo plano.
2. [Corte arquitetônico](evidence/v33-study-b.png): plano escuro de um lado e tipografia em superfície clara do outro, com volume isométrico central. É preciso e contrastante, porém o volume fechado comunica menos a passagem da informação.
3. [Travessia](evidence/v33-study-c.png): planos diagonais em profundidade atravessados por conexões, composição escura assimétrica e texto editorial independente. Escolhido por unir fluxo e precisão, ser identificável sem depender do logotipo e permitir movimento de entrada discreto. O desenho final deve manter os textos e CTAs sempre legíveis, funcionar estaticamente e não alterar o SVG institucional.

## V3.4 — refinamento após avaliação do proprietário

A avaliação humana rejeitou os planos da Travessia e aprovou o símbolo com órbitas da página de produtos. A homepage agora reaproveita o arquivo nis-symbol.svg existente, sem redesenhá-lo, e a mesma geometria orbital em escala maior, com luz contida e texto independente. A disponibilidade do master institucional continua na issue #3; o SVG atual não é apresentado como master confirmado.

O showcase alternado, o documento do Tramita e o rodapé foram preservados. Os novos diagramas Ordume (compra, estoque, venda) e Elotria (conversa, catálogo, pedido) são conceituais e mantêm seus SVGs de marca e estados comerciais. O seletor usa uma grade consistente e o convite final é um único componente compartilhado com conteúdo contextual. Ver comparações em [QUALITY-REPORT.md](QUALITY-REPORT.md).

## V3.5 — acabamento

A abertura e a ordem da homepage foram preservadas. O cabeçalho ganhou indicação de página ativa, superfície mais definida ao rolar e menu mobile em duas colunas. O CTA compartilhado mantém texto e ações agrupados e utiliza a composição orbital já existente, agora com movimento controlado.

Os heroes institucionais usam composições próprias para serviços, método e contato; produtos conserva o símbolo orbital. Os três heroes de produto mantêm as cenas conceituais e os SVGs originais, com enquadramento e cores de ação coerentes com cada identidade. As novas respostas ficam no grupo expansível “Mais perguntas”, sem acrescentar seção à homepage.
