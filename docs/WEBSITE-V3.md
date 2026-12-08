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
