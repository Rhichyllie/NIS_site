# Relatório de qualidade — NIS V3.2

Data: 8 dezembro 2026. Baseline remoto da branch: `ff480ac0a512543f38fadbeb509899bde55f1800`; nenhuma alteração local prévia do usuário foi sobrescrita. Foi criado checkout separado. Dois SVGs herdados tinham finais de linha mistos e foram normalizados sem mudança visual. Antes da correção, o navegador mediu 438,8 px de cabeçalho porque a altura do logotipo não acompanhava a largura. A captura integral do baseline também mostra espaços de conteúdo ainda aguardando o observador de entrada.

## Execução real

- `python -m pip install -r requirements.txt`, `python render_pages.py` e `python scripts/check_site_v3.py`: executados. Após a atualização para Jinja 3.1.6, repetidos em ambiente isolado com Python 3.12.6. Resultado final: **11 páginas e 30 assets em paridade**, incluindo comparação entre renderização Jinja e HTML versionado, descrições, canonicals, sitemap, links, fragmentos e um H1 por página.
- Playwright/Chromium local: **78/78 verificações**, incluindo 66 combinações de 11 páginas com larguras 360, 390, 768, 1024, 1440 e 1920 px; sem overflow horizontal, erro de console, erro de página ou HTTP local inesperado. Inclui menu e Escape, link de salto, FAQ por teclado, hash e seleção, contexto Ordume, caracteres especiais na mensagem, movimento reduzido e menu/seleção/WhatsApp sem JavaScript. O destino WhatsApp foi interceptado; nenhuma mensagem foi enviada. Script reproduzível: [browser-smoke.js](../scripts/browser-smoke.js).
- Os três SVGs originais do Ordume não diferem do baseline. As imagens novas com dimensões explícitas passaram no teste Lighthouse de dimensionamento.
- Os arquivos ativos `site.css` e `site.js` têm respectivamente 24.960 e 4.040 bytes sem compressão (6.618 e 1.674 bytes em gzip local). Imagens e vídeos legados foram preservados, mas não são carregados pelas páginas V3; o antigo `templates/base.html` também não é usado por elas.
- O endereço de preview informado retornou autenticação Vercel e `X-Robots-Tag: noindex` no redirecionamento. A API de deploy identificou a branch e o commit do baseline. A página autenticada e a produção não foram auditadas visualmente nesta etapa; o HTML gerado não contém `noindex` global.

## Lighthouse local

Lighthouse 13.7.0, Chrome headless 158, homepage servida em `127.0.0.1`; valores de laboratório, sujeitos à carga da máquina, sem CDN ou rede real. As duas execuções móveis após dimensionar imagens tiveram variação:

| Execução | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Móvel 1](evidence/lighthouse-mobile-run2.json) | 87 | 100 | 100 | 100 | 0,9 s | 0,06 | 490 ms |
| [Móvel 2](evidence/lighthouse-mobile-run3.json) | 92 | 100 | 100 | 100 | 0,9 s | 0 | 350 ms |
| [Desktop](evidence/lighthouse-desktop.json) | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms |

A meta móvel de performance ≥90 não foi consistente: uma execução registrou tarefa longa classificada como `other`, sem atribuição a script. Investigar e repetir em preview/dispositivos reais. TBT é métrica de laboratório e **não é INP**; INP de campo não foi medido. As notas de acessibilidade são da homepage e não substituem revisão humana.

## Evidências visuais

- [Antes, desktop integral](evidence/baseline-desktop.png) e [antes, mobile](evidence/baseline-mobile.png).
- [Depois, desktop integral](evidence/v32-desktop.png) e [depois, mobile](evidence/v32-mobile.png).
- [Seletor no mobile](evidence/navigator-mobile.png) e [Ordume no desktop](evidence/ordume-desktop.png). Os diagramas são ilustrativos.

## Limites restantes

WebKit, Firefox, zoom de navegador, leitor de tela, revisão humana de contraste e dispositivos reais não foram executados. Não há medição de conversão ou INP de campo. CI de smoke sem segredos, preview autenticado, validação comercial, masters e demonstrações reais permanecem nas issues [#2–#9](ROADMAP.md). Não foi feito merge nem publicação em produção.

## V3.3 — Signature Experience

Baseline aceito: `6c61d2953f45d6e55bd12ca1ad39f98f31de90c4`, branch limpa e sem commits remotos posteriores ao início. O gerador e o verificador passaram novamente em Python 3.12.6: 11 páginas, canonicals, sitemap, links e 30 assets em paridade. Os SVGs de Tramita, Ordume e Elotria não foram alterados.

### Navegadores e acessibilidade

- [Matriz Playwright](evidence/v33-browser-results.json): **88/88 em cada motor**, Chromium 158, Firefox 159 e WebKit 27.2. Cada motor percorreu 11 páginas em 360, 390, 768, 1024, 1440 e 1920 px, além de teclado, menu, seletor e seus quatro CTAs, FAQ, contato interceptado, caracteres especiais, ponteiro fino, movimento reduzido e fallback sem JavaScript. Nenhuma mensagem foi enviada.
- O WebKit em sua configuração padrão inicialmente pulava links ao pressionar Tab. Os links passaram a ter `tabindex="0"` explícito, preservando a ordem do documento inclusive sem JS; o teste passou nos três motores. O smoke também aceita `304` do cache como resposta HTTP válida.
- [axe-core 4.11](evidence/v33-accessibility.json): 22 auditorias WCAG automatizadas, nas 11 páginas em 390 e 1440 px, sem violações detectadas. Oito auditorias retornaram contraste **inconclusivo** para rótulos decorativos sobre arte/gradiente das páginas legadas. Para esses rótulos, amostras calculadas nas cores e extremos estimados de fundo ficaram entre **4,91:1 e 9,41:1**; isso não substitui revisão visual humana de todos os estados.
- Reflow equivalente a uma janela de 1440 px em zoom 200%: 11/11 páginas sem overflow em viewport CSS de 720 px. A automação gráfica não conseguiu acessar a janela do navegador; o controle de zoom real não foi testado. Leitor de tela e dispositivos físicos também não foram testados.

### Desempenho local e investigação do TBT

Lighthouse 13.7.0/Chrome headless 158 em `127.0.0.1`; as categorias estão na ordem Performance / Accessibility / Best Practices / SEO. Os valores variam com a máquina e não representam usuários em produção.

| Execução | Categorias | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: |
| [V3.2, nova referência móvel](evidence/v33-v32-mobile-lighthouse.json) | 100 / 100 / 100 / 100 | 0,9 s | 0,06 | 10 ms |
| [V3.3, entrada animada móvel 1](evidence/v33-mobile-lighthouse-1.json) | 83 / 100 / 100 / 100 | 1,1 s | 0 | 710 ms |
| [V3.3, entrada animada móvel 2](evidence/v33-mobile-lighthouse-2.json) | 91 / 100 / 100 / 100 | 1,1 s | 0,06 | 350 ms |
| [V3.3, movimento reduzido](evidence/v33-mobile-lighthouse-reduced.json) | 100 / 100 / 100 / 100 | 1,1 s | 0,06 | 0 ms |
| [V3.3 final, móvel 1](evidence/v33-mobile-lighthouse-final-1.json) | 100 / 100 / 100 / 100 | 1,1 s | 0,06 | 0 ms |
| [V3.3 final, móvel 2](evidence/v33-mobile-lighthouse-final-2.json) | 99 / 100 / 100 / 100 | 1,3 s | 0,06 | 40 ms |
| [V3.3 final, desktop](evidence/v33-desktop-lighthouse.json) | 100 / 100 / 100 / 100 | 0,3 s | 0 | 0 ms |

As tarefas longas das execuções lentas foram classificadas pelo Lighthouse como `other`, sem atribuição a script. A entrada do hero foi simplificada em mobile, a leitura forçada de layout na seleção foi removida e o observador foi restrito às histórias de produto. As duas medições finais melhoraram, mas as amostras não demonstram causalidade nem eliminam a necessidade de repetir em preview e dispositivos reais. O LCP ficou maior que na referência local, ainda abaixo da meta de 2,5 s. INP de campo não foi medido.

O CSS e JS ativos medem 32.389 e 5.358 bytes (8.185 e 1.962 bytes em gzip local). A transferência total na medição local, sem compressão do servidor Python, passou de 59.648 para 74.251 bytes. Nenhuma biblioteca de motion foi incluída; comparação e licença estão em [MOTION-DESIGN.md](MOTION-DESIGN.md).

### Comparação visual e pendências

[Hero V3.2 desktop](evidence/v33-before-desktop.png) · [Hero V3.3 desktop](evidence/v33-after-desktop.png) · [V3.2 mobile](evidence/v33-before-mobile.png) · [V3.3 mobile](evidence/v33-after-mobile.png) · [página V3.3 completa](evidence/v33-after-full.png) · [Ordume V3.3](evidence/v33-after-ordume.png). Os três estudos estão em [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

As capturas encontradas no repositório Tramita são evidências de engenharia, sem aprovação identificada para publicação comercial; não foram incorporadas. Permanecem abertas as confirmações de masters, demonstrações reais, oferta comercial e revisão visual autenticada do preview nas issues #2–#9. A V3.3 é candidata para revisão humana, não autorização de produção.

## V3.4 — Commercial Refinement

Baseline: commit 2b592d69a68a48494dfc3a24d149ca9f651b4b0a, checkout limpo na branch de trabalho. As alterações atendem à revisão registrada na [#10](https://github.com/Rhichyllie/NIS_site/issues/10); a conclusão depende da avaliação humana. Nenhum SVG original de marca, rota, configuração de produção ou rodapé foi substituído.

### Extensão e posição dos produtos

O script [homepage-metrics.cjs](../scripts/homepage-metrics.cjs) usa Chrome, viewport 1440 × 900, movimento reduzido e estado inicial com JavaScript. Conta palavras pelo segmentador pt-BR do navegador: o texto renderizado de body e main inclui o conteúdo abaixo da dobra, mas exclui respostas de FAQ fechadas, resultados não selecionados, scripts, estilos e fallback noscript. A primeira dobra é contada pelos retângulos das palavras que intersectam o viewport; não é uma métrica de leitura ou engajamento.

| Medida | [V3.3](evidence/v34-home-baseline.json) | [V3.4](evidence/v34-home-final.json) | Variação |
| --- | ---: | ---: | ---: |
| Palavras no body inicialmente renderizado | 763 | 344 | −54,9% |
| Palavras no conteúdo principal | 701 | 282 | −59,8% |
| Palavras na primeira dobra | 58 | 43 | −25,9% |
| Seções principais, incluindo hero | 10 | 6 | −40% |
| Início da seção de produtos | 2.262 px / 2,51 telas | 757 px / 0,84 tela | −66,5% em pixels |
| Altura total da página | 8.034 px | 5.288 px | −34,2% |

### Testes funcionais e acessibilidade

- Instalação de requirements, renderização e verificador: executados com Python 3.12.6/Jinja 3.1.6. O verificador passou em 11 páginas e 30 assets, com links, fragmentos, metadados, sitemap e paridade.
- [Playwright](evidence/v34-browser-results.json): 93/93 verificações em cada motor Chromium 158, Firefox 159 e WebKit 27.2; 66 combinações de página e largura por motor (360, 390, 768, 1024, 1440 e 1920 px). Inclui teclado no seletor, menu, FAQ, hash, ausência de overflow, CTA contextual, movimento orbital e preferência reduzida, fallback sem JS e erros locais.
- [Auditoria comercial](evidence/v34-commercial-audit.json): 32/32, incluindo os nove CTAs compartilhados nas demais páginas, o CTA da homepage, contexto no formulário, caracteres especiais, alinhamento dos quatro estados em 360, 390 e 1440 px e fallback. Os destinos WhatsApp foram interceptados; nenhuma mensagem foi enviada.
- [axe-core 4.11](evidence/v34-accessibility.json): 22 auditorias das 11 páginas em 390 e 1440 px, sem violações automáticas. Oito retornaram verificação de contraste inconclusiva em elementos de arte/gradiente; as amostras de cores documentadas no arquivo variam de 4,91:1 a 9,41:1 e não substituem inspeção humana de todos os estados.
- Reflow equivalente a uma janela de 1440 px em zoom de 200%: 11/11 páginas sem overflow em viewport CSS de 720 px. Isso não é um teste do controle de zoom real do navegador. O [teste do atalho](evidence/v34-zoom-probe.json) no Chrome headless não alterou o zoom; ele não foi considerado aprovado. Leitor de tela, zoom real, dispositivos físicos e revisão humana de contraste permanecem na #2.

### Comparação visual

Capturas reais com Chrome local e movimento reduzido; a referência V3.3 foi servida do commit baseline:

| Área | V3.3 | V3.4 |
| --- | --- | --- |
| Hero desktop | [antes](evidence/v34-comparison-before-hero-desktop.png) | [depois](evidence/v34-after-hero-desktop.png) |
| Hero mobile completo | [antes](evidence/v34-comparison-before-hero-mobile-full.png) | [depois](evidence/v34-after-hero-mobile-full.png) |
| Produtos | [antes](evidence/v34-comparison-before-product-showcase.png) | [depois](evidence/v34-after-product-showcase.png) |
| Seletor | [antes](evidence/v34-comparison-before-selector-full.png) | [depois](evidence/v34-after-selector-full.png) |
| CTA comercial | [antes](evidence/v34-comparison-before-cta-full.png) | [depois](evidence/v34-after-cta-full.png) |
| Serviços | [antes](evidence/v34-comparison-before-services-detail.png) | [depois](evidence/v34-after-services-detail.png) |
| Formulário de contato | [antes](evidence/v34-comparison-before-contact-form.png) | [depois](evidence/v34-after-contact-form.png) |
| Homepage integral | [antes](evidence/v34-comparison-before-home-full.png) | [depois](evidence/v34-after-home-full.png) |

Os arquivos visuais são capturas de implementação; as cenas de produto são diagramas conceituais, não telas reais.

### Lighthouse local

Lighthouse 13.7.0, Chrome headless 158, homepage em servidor Python local. Valores de laboratório, sem CDN ou rede real; podem variar com a carga da máquina. Categorias na ordem Performance / Accessibility / Best Practices / SEO.

| Execução | Categorias | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: |
| [Mobile final 1](evidence/v34-mobile-lighthouse-final-1.json) | 100 / 100 / 100 / 100 | 1,13 s | 0 | 5 ms |
| [Mobile final 2](evidence/v34-mobile-lighthouse-final-2.json) | 100 / 100 / 100 / 100 | 1,13 s | 0 | 0 ms |
| [Desktop final](evidence/v34-desktop-lighthouse-final.json) | 100 / 100 / 100 / 100 | 0,30 s | 0 | 0 ms |

Antes do ajuste final de foco, duas medições móveis locais registraram Performance 99 e TBT de 27 e 75 ms, ilustrando a variação do teste. Nas medições finais, o relatório atribuiu a maior parte do trabalho principal a estilo/layout e atividades não classificadas; não há base para afirmar uma causa única ou ganho garantido. A transferência local total foi de 72.718 bytes, sem compressão do servidor Python. TBT não é INP: o INP de usuários reais não foi medido.

### Limites

Os resultados se referem ao site estático servido localmente. A inspeção visual do preview protegido depende de autenticação; não foi criado link público de bypass. Permanecem abertas a revisão humana da #10 e as pendências das issues #2–#9, inclusive masters, materiais demonstrativos autorizados, disponibilidade comercial e dados reais de campo. Nenhuma publicação em produção ou merge foi feita.

## V3.5 — acabamento antes do lançamento

Baseline 3ea768a5ac34cbaecde29a86b7c9ad05decb114d, com checkout limpo. O hero e a ordem principal da homepage foram preservados; a única alteração no arquivo do hero foi a prioridade de carregamento do símbolo existente. A navegação mobile é inicializada imediatamente após o cabeçalho para evitar mudança de altura antes do conteúdo; sem JavaScript os links permanecem visíveis, e o menu também funciona se o script secundário falhar.

O CTA usa órbitas e dois pontos SVG com movimento contínuo somente enquanto o gráfico estiver visível, a aba ativa e o movimento permitido. As três perguntas anteriores foram mantidas; quatro novas ficam no grupo nativo “Mais perguntas”. A estrutura, os textos principais, as cenas e os status comerciais dos produtos foram preservados. Os heroes de serviços, método e contato ganharam ilustrações institucionais; o de produtos conserva a órbita NIS e os de produto conservam os diagramas conceituais.

### Tamanho da homepage

O mesmo [método da V3.4](../scripts/homepage-metrics.cjs), Chrome em 1440 × 900 e estado inicial, registrou 344 → 346 palavras renderizadas no body, 282 → 284 no conteúdo principal e 43 → 43 na primeira dobra. As duas palavras adicionais são o controle “Mais perguntas”; as novas respostas permanecem fechadas inicialmente. O número de seções ficou em seis, o início dos produtos em 757 px e a altura total em 5.288 → 5.290 px. [Medição V3.4](evidence/v34-home-final.json) · [medição V3.5](evidence/v35-home-final.json).

### Comparação visual

Capturas locais reais em Chrome com movimento reduzido; cada par usa a mesma resolução:

| Área | V3.4 | V3.5 |
| --- | --- | --- |
| Header desktop | [antes](evidence/v35-before-header-desktop.png) | [depois](evidence/v35-after-header-desktop.png) |
| Header mobile aberto | [antes](evidence/v35-before-header-mobile-open.png) | [depois](evidence/v35-after-header-mobile-open.png) |
| CTA desktop | [antes](evidence/v35-before-cta.png) | [depois](evidence/v35-after-cta.png) |
| CTA mobile | [antes](evidence/v35-before-cta-mobile.png) | [depois](evidence/v35-after-cta-mobile.png) |
| Produtos | [antes](evidence/v35-before-hero-produtos.png) | [depois](evidence/v35-after-hero-produtos.png) |
| Serviços | [antes](evidence/v35-before-hero-servicos.png) | [depois](evidence/v35-after-hero-servicos.png) |
| Como trabalhamos | [antes](evidence/v35-before-hero-processos.png) | [depois](evidence/v35-after-hero-processos.png) |
| Contato | [antes](evidence/v35-before-hero-contato.png) | [depois](evidence/v35-after-hero-contato.png) |
| Tramita | [antes](evidence/v35-before-hero-tramita.png) | [depois](evidence/v35-after-hero-tramita.png) |
| Ordume | [antes](evidence/v35-before-hero-ordume.png) | [depois](evidence/v35-after-hero-ordume.png) |
| Elotria | [antes](evidence/v35-before-hero-elotria.png) | [depois](evidence/v35-after-hero-elotria.png) |
| Homepage integral | [antes](evidence/v35-before-home-full.png) | [depois](evidence/v35-after-home-full.png) |

### Desempenho local

Lighthouse 13.7.0, Chrome 158 headless, servidor Python local. Categorias na ordem Performance / Accessibility / Best Practices / SEO. As medições são de laboratório e variam com a carga da máquina.

| Medição | Categorias | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: |
| [V3.4 no mesmo ambiente, 1](evidence/v35-lighthouse-v34-baseline-1.json) | 100 / 100 / 100 / 100 | 1,45 s | 0 | 0 ms |
| [V3.4 no mesmo ambiente, 2](evidence/v35-lighthouse-v34-baseline-2.json) | 100 / 100 / 100 / 100 | 1,36 s | 0,060 | 0 ms |
| [V3.5 mobile final, 1](evidence/v35-lighthouse-final-mobile-1.json) | 100 / 100 / 100 / 100 | 1,30 s | 0 | 0 ms |
| [V3.5 mobile final, 2](evidence/v35-lighthouse-final-mobile-2.json) | 90 / 100 / 100 / 100 | 1,54 s | 0,0003 | 425 ms |
| [V3.5 mobile final, 3](evidence/v35-lighthouse-final-mobile-3.json) | 100 / 100 / 100 / 100 | 1,14 s | 0 | 70 ms |
| [V3.5 desktop final](evidence/v35-lighthouse-final-desktop.json) | 100 / 100 / 100 / 100 | 0,31 s | 0 | 8 ms |

Antes da correção do menu, uma [medição mobile](evidence/v35-lighthouse-mobile-2.json) registrou CLS 0,112; outra [registrou TBT 333 ms](evidence/v35-lighthouse-mobile-1.json). A inicialização antecipada removeu o salto observado nas medições finais. A prioridade do símbolo foi explicitada, mas as amostras não comprovam ganho de LCP. Três medições intermediárias também registraram TBT de [120](evidence/v35-lighthouse-priority-mobile-1.json), [311](evidence/v35-lighthouse-priority-mobile-2.json) e [0 ms](evidence/v35-lighthouse-priority-mobile-3.json). Nas medições finais ele oscilou de 0 a 425 ms, enquanto as duas amostras da V3.4 registraram 0 ms: é uma diferença a investigar em preview e dispositivos reais, sem atribuição causal comprovada. TBT não é INP; não há dados de INP de campo.

### Testes e limites

- Instalação de requirements, renderização e verificador: executados. A verificação passou em **11 páginas e 30 assets**, incluindo metadados, sitemap, links e paridade.
- [Playwright](evidence/v35-browser-results.json): **102/102 verificações em cada motor** Chromium 158, Firefox 159 e WebKit 27.2, com 11 páginas em seis larguras. Inclui menu, teclado, FAQ adicional, seletor, hash, CTAs, WhatsApp interceptado, ausência de overflow e erros de console, fallback sem JS e menu funcional quando o script secundário falha. Verifica também que o movimento do CTA é pausado fora da tela e com preferência reduzida.
- [Auditoria comercial](evidence/v35-commercial-audit.json): 32/32; nenhuma mensagem enviada. Uma tentativa concorrente encontrou recusas do servidor local; a matriz e a auditoria foram repetidas isoladamente sem erros.
- [axe-core 4.11](evidence/v35-accessibility.json): 25 auditorias, incluindo FAQ e menu expandidos, sem violações automáticas. Em 14 auditorias houve contraste inconclusivo; isso requer inspeção humana. Amostras calculadas dos novos botões Ordume e Elotria: 6,27:1 e 10,44:1, respectivamente.
- Reflow equivalente a 200%: 11/11 páginas sem overflow em viewport CSS de 720 px. O [teste do atalho de zoom real](evidence/v35-zoom-probe.json) não alterou o zoom no Chrome headless e não foi considerado aprovado. Leitor de tela, zoom real, dispositivos físicos e revisão dos contrastes inconclusivos permanecem pendentes.
- Na medição local sem compressão de servidor, a transferência total da homepage foi 80.790 bytes. Os arquivos HTML/CSS/JS mediram, respectivamente, 5.946 / 9.571 / 2.375 bytes em gzip local; esses números não representam necessariamente a transferência no preview ou em produção.

**Parecer: NO-GO para publicação em produção.** A candidata está pronta para revisão humana, mas as issues P0 [#2](https://github.com/Rhichyllie/NIS_site/issues/2), [#3](https://github.com/Rhichyllie/NIS_site/issues/3) e [#5](https://github.com/Rhichyllie/NIS_site/issues/5) seguem abertas para acessibilidade manual/preview, masters e confirmação da oferta comercial. A variação de TBT também requer investigação. A issue [#10](https://github.com/Rhichyllie/NIS_site/issues/10) permanece aberta para revisão da V3.5. Nenhum merge ou publicação em produção foi feito.
