# Pendências e continuidade

As issues existentes já cobrem os pontos abaixo; não foram criadas duplicatas nem fechadas tarefas parcialmente concluídas.

## [#2 — Validação antes da publicação](https://github.com/Rhichyllie/NIS_site/issues/2)
- **Problema / objetivo:** smoke local não substitui revisão humana e validação completa em navegadores e preview.
- **Prioridade:** P0. **Escopo:** WebKit, zoom, leitor de tela, contraste, CI sem segredos e preview autenticado; repetir métricas no ambiente publicado.
- **Dependências:** acesso apropriado ao preview e decisão sobre CI. **Aceite:** fluxos e critérios da issue aprovados sem bloqueios. **Evidências:** relatórios, capturas, ambiente e resultados por navegador.

## [#3 — Masters de marca](https://github.com/Rhichyllie/NIS_site/issues/3)
- **Problema / objetivo:** NIS usa reconstrução aproximada, Tramita apenas símbolo existente e Elotria prévia Continuum; obter arquivos aprovados e validar aplicações.
- **Prioridade:** P0. **Escopo:** lockups, favicon e imagem social; preservar geometria e sete lâminas do Ordume.
- **Dependências:** responsável pelas marcas e masters. **Aceite:** comparação e aprovação dos arquivos e contrastes. **Evidências:** masters autorizados, capturas e confirmação do responsável.

## [#4 — Demonstrações reais](https://github.com/Rhichyllie/NIS_site/issues/4)
- **Problema / objetivo:** diagramas são conceituais e não comprovam interface real; produzir material demonstrativo confiável.
- **Prioridade:** P0. **Escopo:** Tramita e Ordume, com dados sintéticos e sem informações sensíveis; Elotria continua como proposta.
- **Dependências:** ambientes demo, disponibilidade e autorização. **Aceite:** roteiro e capturas revisados e otimizados. **Evidências:** arquivos aprovados e registro de autorização.

## [#5 — Oferta e processo comercial](https://github.com/Rhichyllie/NIS_site/issues/5)
- **Problema / objetivo:** disponibilidade, condições e responsabilidades comerciais ainda não têm confirmação formal.
- **Prioridade:** P0. **Escopo:** público, demonstração, implantação, suporte, condições, responsável e acompanhamento.
- **Dependências:** decisão da NIS e teste de linguagem com compradores. **Aceite:** oferta e roteiro aprovados sem promessas não verificadas. **Evidências:** aprovação e registros de entrevistas.

## [#6 — Funil e privacidade](https://github.com/Rhichyllie/NIS_site/issues/6)
- **Problema / objetivo:** ainda não há medição real de visitas, conversas recebidas ou vendas.
- **Prioridade:** P1. **Escopo:** eventos mínimos, política de privacidade, retenção e registro comercial/CRM; diferenciar clique e contato recebido.
- **Dependências:** revisão de privacidade e autorização de ferramenta. **Aceite:** coleta mínima testada e funil documentado. **Evidências:** revisão, configuração aprovada e amostra de eventos sem dados pessoais.

## [#7 — Direção e motion](https://github.com/Rhichyllie/NIS_site/issues/7)
- **Problema / objetivo:** a direção NIS Flux precisa de aprovação visual e validação humana de movimento.
- **Prioridade:** P1. **Escopo:** comparar as três direções documentadas, fluxos, teclado, movimento reduzido e desempenho em dispositivos reais.
- **Dependências:** revisão de marca e disponibilidade de revisores. **Aceite:** direção aprovada e ausência de bloqueios de legibilidade. **Evidências:** capturas, observações e orçamento de desempenho.

## [#8 — SEO e intenção comercial](https://github.com/Rhichyllie/NIS_site/issues/8)
- **Problema / objetivo:** três páginas de intenção e metadados foram adicionados, mas a demanda de busca e a indexação ainda não foram medidas.
- **Prioridade:** P1. **Escopo:** pesquisa de termos, revisão de conteúdo, Search Console, canonical e indexação após publicação autorizada.
- **Dependências:** acesso a dados de busca e validação comercial. **Aceite:** páginas revisadas, sitemap lido e consultas acompanhadas sem promessas de ranking. **Evidências:** pesquisa, inspeção de URLs e métricas comparáveis.

## [#9 — Confiança e materiais de venda](https://github.com/Rhichyllie/NIS_site/issues/9)
- **Problema / objetivo:** ainda não há depoimentos ou resultados autorizados; ampliar a prova comercial verificável.
- **Prioridade:** P2. **Escopo:** demonstrações, casos aprovados, FAQ de produto e materiais consistentes.
- **Dependências:** autorização de clientes, dados verificáveis e disponibilidade dos produtos. **Aceite:** somente fatos e materiais aprovados publicados. **Evidências:** autorizações e fontes dos resultados.

## Atualização V3.3

- **#2:** Chromium, Firefox e WebKit passaram na matriz automatizada; permanecem revisão com leitor de tela, zoom real de navegador, dispositivos físicos, CI e preview autenticado. O reflow equivalente a 200% foi verificado, mas o controle gráfico de zoom não respondeu no ambiente de automação.
- **#3:** o repositório Tramita contém um wordmark, mas sua aprovação para esta aplicação não foi comprovada. Confirmar com o responsável antes de substituir o símbolo em uso.
- **#4:** há capturas de engenharia no repositório Tramita, sem autorização encontrada para uso comercial. Ordume dispõe de assets de marca; Elotria permanece documental. Revisar e autorizar capturas com dados sintéticos antes de usá-las no site.
- **#7:** três estudos e uma implementação nativa estão registrados. A aprovação visual humana e o orçamento em dispositivos reais continuam pendentes.
- **#9:** a seção institucional apresenta somente nome e contatos já documentados. Cases e depoimentos continuam sujeitos a fatos e autorização verificáveis.

## Atualização V3.4 — [#10](https://github.com/Rhichyllie/NIS_site/issues/10)

- **Problema:** a V3.3 foi considerada longa, com hero e duas ilustrações desconectados do objetivo comercial. **Objetivo:** tornar o caminho de produto a conversa mais claro e conciso.
- **Prioridade:** P0 para revisão humana. **Escopo:** hero orbital, ordem e texto da homepage, seletor, cenas conceituais, CTA compartilhado, serviços e contato; sem alterações em produção.
- **Dependências:** revisão do proprietário, disponibilidade de preview autenticado e confirmação comercial dos produtos. **Aceite:** aprovação visual e comercial explícita das mudanças e evidência de regressão satisfatória. **Evidências:** comparações e relatório de testes em [QUALITY-REPORT.md](QUALITY-REPORT.md). A issue permanece aberta até o aceite humano.
- **Vínculos:** #2 continua para leitor de tela, zoom real, dispositivos e CI; #3 para masters; #4 para demonstrações e capturas autorizadas; #5 para disponibilidade e oferta; #6 para privacidade e medição; #7 para aprovação visual e movimento; #8 para pesquisa/indexação; #9 para provas comerciais. Não substituir essas tarefas pela conclusão visual da V3.4.

## Atualização V3.5

O proprietário aprovou quase toda a V3.4 e solicitou acabamento em navegação, CTA, heroes internos e FAQ. A #10 segue aberta para revisar a V3.5 e confirmar o aceite; as dependências e evidências das issues #2–#9 continuam válidas. A revisão de prontidão para produção deve considerar especialmente masters, disponibilidade comercial, acessibilidade manual e o preview autenticado.
