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
