# NIS V3 — Organizar a complexidade
## Decisão de marca e conteúdo
A NIS é a marca institucional. Produtos: Tramita (demonstração), Ordume (em desenvolvimento), Elotria (em breve). Não afirmar clientes, resultados medidos, preços, certificações, integração fiscal, integrações de canais ou datas sem validação do responsável. NIS Care fica fora da navegação até autorização.
## Identidade
Tokens: #102033, #246BFD, #28C7F7, #6F5CF3, #465468, #F7FAFC. O símbolo NIS e o wordmark são uma reconstrução vetorial aproximada a partir da referência visual fornecida, sujeitos à substituição pelo arquivo mestre. Tramita usa o símbolo existente do produto; Elotria usa a prévia Continuum existente; Ordume usa os masters SVG da identidade v2, obtidos sem alteração do commit a75c9a5810ad0564a2662ae99bd4d64d315b70c1 no repositório Ordume; preservar geometria e paleta, sem codinome na comunicação pública. Diagramas são explicitamente ilustrativos.
## Implementação
Manter Jinja2 + site estático e o deploy Vercel atual baseado em public/. O CSS e JS próprios fornecem direção editorial, navegação responsiva, movimento leve, SVG orbital e cartões de produto. Sem dependências externas de runtime, sem vídeos automáticos, sem rastreadores, sem formulários externos novos. Contato usa WhatsApp, telefone exibido e e-mail já existentes.
## Bibliotecas avaliadas
- GSAP + ScrollTrigger: opção para cenas editoriais com timeline e scroll; uso comercial em site institucional permitido conforme licença vigente. Referência https://github.com/greensock/GSAP. Adotar somente com versão fixada, cópia local, revisão de licença e teste de reduced motion.
- Motion: alternativa mais leve para transições; avaliar antes de adotar https://motion.dev/.
- Lucide: opção de ícones consistentes, se necessário https://lucide.dev/.
- Playwright: testes de navegador e regressão visual. Não adicionados à runtime.
Nesta primeira candidata, nenhuma dependência JS nova é necessária.
## Aceite antes do merge
1. Rodar python -m pip install -r requirements.txt e python render_pages.py; conferir public/ e git diff.
2. Rodar python scripts/check_site_v3.py. Executar smoke de navegador em 360, 390, 768, 1024 e 1440px; validar menu, navegação, CTA WhatsApp/e-mail, navegação sem JS, foco e prefers-reduced-motion.
3. Validar fidelidade do símbolo NIS, master vetorial NIS e aplicação dos masters Ordume; obter imagens reais dos sistemas para substituir as ilustrações somente quando aprovadas.
4. Validar textos e status comerciais de cada produto; validar todos os links e dados de contato, SEO, favicon social e acessibilidade. Medir Lighthouse real, sem alegar pontuações antes de executar.
5. Revisar preview Vercel antes do merge. Não publicar produção a partir desta branch sem revisão.
## Fontes de informação
Site institucional e README dos produtos, consultados para descrever capacidades sem divulgar detalhes internos. Nenhum dado privado de cliente deve entrar em material público.

## V3.1 — conversão e experiência
- Seletor por necessidade com quatro caminhos, CTAs contextuais e exemplos ilustrativos. Sem JS, os links são âncoras e todos os resultados ficam disponíveis.
- FAQ comercial e preparação local de mensagem via WhatsApp (sem backend, persistência ou envio automático); aviso de confidencialidade. Contato direto continua disponível.
- Movimento de seleção e paralaxe discreta com ponteiro fino, respeitando preferência por movimento reduzido. Referência https://web.dev/articles/animations-guide.
- Próximo passo: medir conversão sem coletar conteúdo da conversa, após revisão de privacidade. Funil visita → interesse → conversa recebida → reunião → venda. Não confundir clique com lead recebido.
- Referências de direção: https://www.nngroup.com/reports/b2b-websites-usability/ e https://www.navattic.com/report/b2b-buyer-first-best-practices-report-2024. Estudos orientam hipóteses, não garantem conversão.

## V3.2 — NIS Flux

Esta seção atualiza a candidata anterior. A direção escolhida e as outras duas opções estão em [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). A homepage agora apresenta os problemas, um seletor com fluxo ilustrativo, produtos em composições próprias, serviços, segmentos, método, FAQ e contato. Não há novas bibliotecas JavaScript de produção; detalhes e avaliação estão em [MOTION-DESIGN.md](MOTION-DESIGN.md).

O contato aceita `?interesse=tramita|ordume|elotria|servicos`, sem dados pessoais na URL de entrada. O formulário prepara a mensagem localmente; o visitante confirma no WhatsApp. As páginas de intenção tratam gestão documental, ERP para comércio e automação sem afirmar disponibilidade comercial não confirmada. O plano comercial e de medição está em [COMMERCIAL-GROWTH.md](COMMERCIAL-GROWTH.md).

O gerador produz 11 páginas, `robots.txt` e sitemap com canonicals de produção. Metadados específicos, Open Graph e Organization usam dados já presentes no site. O cartão social 1200×630 é gerado a partir de `static/v3/social-card.svg`, que utiliza o lockup NIS existente; o master institucional permanece pendente. Os SVGs Ordume não foram alterados. O preview consultado retornou `X-Robots-Tag: noindex` e autenticação Vercel; a [documentação da Vercel](https://vercel.com/docs/headers/response-headers) descreve a proteção para previews, com exceções quando há domínio de produção atribuído. Não existe `noindex` global no HTML de produção.

Ver [QUALITY-REPORT.md](QUALITY-REPORT.md) para os testes realizados e limites, e [ROADMAP.md](ROADMAP.md) para pendências vinculadas às issues. A revisão de marca, disponibilidade comercial, provas reais e preview protegido continua obrigatória antes de uma publicação em produção.

## V3.3 — Signature Experience

O hero usa a direção Travessia, escolhida após três estudos registrados no [sistema de design](DESIGN-SYSTEM.md). A geometria em profundidade é uma ilustração de fluxo e não altera o símbolo NIS. O movimento é progressivo, respeita preferência reduzida e mantém o conteúdo visível. As histórias de Tramita, Ordume e Elotria têm composições próprias e são identificadas como conceituais; os SVGs de marca existentes são preservados.

A pesquisa dos repositórios em dezembro de 2026 encontrou capturas de engenharia e um arquivo de wordmark do Tramita, assets de marca do Ordume e a identidade Continuum da Elotria. Não foi comprovada a aprovação do wordmark Tramita para esta aplicação nem encontrada autorização para publicar as capturas como material comercial; nenhum deles foi substituído ou copiado para o site. O repositório Elotria confirma fase documental em revisão, sem aplicação executável. As issues #3 e #4 continuam abertas para masters e demonstrações aprovadas.

O seletor mantém links por necessidade, CTAs com contexto e fallback sem JavaScript. A seção institucional usa nome e canais já documentados pela NIS, sem depoimentos, clientes ou métricas inventados. A avaliação de GSAP e a gramática nativa constam em [MOTION-DESIGN.md](MOTION-DESIGN.md).

## V3.4 — Commercial Refinement

A issue [#10](https://github.com/Rhichyllie/NIS_site/issues/10) registra a revisão humana da V3.3. A homepage foi reduzida para hero, showcase, seletor, serviços e segmentos, FAQ e contato; as rotas e o rodapé permanecem. O símbolo e órbitas da página de produtos fundamentam a nova abertura. Os componentes de produto preservam marcas e status; as ilustrações substituídas são explicitamente conceituais.

O seletor foi alinhado nos quatro estados e o CTA compartilhado em templates/_commercial-cta.html recebe título, apoio, destino e rótulo por página. A página de serviços responde a quatro problemas comuns; contato continua preparando a mensagem no navegador, sem envio automático. A página aprovada de produtos mantém sua composição, com apenas o CTA final trocado. Método de medição, capturas e testes estão em [QUALITY-REPORT.md](QUALITY-REPORT.md).

## V3.5 — acabamento final

Sem reordenar ou reescrever a abertura da homepage, a V3.5 refina cabeçalho, CTA compartilhado, hover, menu mobile e sete heroes internos. O FAQ mantém as três perguntas anteriores e oferece quatro respostas adicionais em um grupo expansível. O movimento do CTA é pausado fora da tela e respeita a preferência de movimento reduzido; links e FAQ continuam operáveis sem JavaScript. Evidências e limites estão em [QUALITY-REPORT.md](QUALITY-REPORT.md).

O menu é inicializado em um pequeno script junto ao cabeçalho, antes do conteúdo principal, para evitar uma mudança de altura no carregamento. Se o JavaScript estiver desabilitado, os links continuam visíveis; se o script secundário não carregar, o menu continua operável. O símbolo do hero mantém o mesmo arquivo e recebeu apenas prioridade de carregamento.
