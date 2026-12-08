# Movimento NIS V3.2

O conceito interno NIS Flux representa uma informação passando por etapas. A linha do hero é traçada uma vez; o seletor revela a alternativa escolhida e seus passos em sequência; elementos editoriais podem receber uma entrada curta ao aparecer. Os rótulos continuam legíveis e a sequência é compreensível sem movimento. Não há controle da rolagem. A animação contínua acrescentada na V3.5 está descrita abaixo.

## Implementação e acessibilidade

- CSS e SVG locais, com `IntersectionObserver` e JavaScript próprio para seleção; sem bibliotecas de animação na página.
- O conteúdo nunca fica invisível esperando o observador. As opções são links para âncoras e todos os resultados ficam disponíveis sem JavaScript.
- `prefers-reduced-motion: reduce` remove animações, transições e rolagem suave. A seleção e os CTAs permanecem operáveis por teclado.
- O fluxo é uma ilustração, não uma captura de produto. O movimento não representa um processamento real.

## Alternativas avaliadas em dezembro de 2026

| Opção | Avaliação e decisão |
| --- | --- |
| CSS e SVG | Nativos, sem custo adicional de runtime; suficientes para linha, estados e pequenas entradas. Adotados. |
| [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) | Nativa e adequada a controle programático; não acrescentaria valor às transições atuais. Não adotada. |
| [CSS scroll-driven](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline) | Disponível nos navegadores recentes, mas não em todos os dispositivos antigos; exigiria fallback. Não necessária para esta narrativa. |
| [GSAP/ScrollTrigger](https://gsap.com/community/standard-license/) | Boa opção para sequências complexas; licença padrão permite uso em sites, com restrições para ferramentas de criação visual concorrentes. Não justifica o peso e a manutenção agora. Rever licença e versão antes de adotar. |
| [Motion](https://github.com/motiondivision/motion/blob/main/LICENSE.md) | Biblioteca MIT, com recursos pagos separados; útil para sequências mais ricas, mas não necessária aqui. |
| [Three.js](https://threejs.org/license/) | MIT; uma cena 3D não explica melhor os fluxos e adicionaria custo gráfico e de carregamento. Não adotado. |
| [Lucide](https://lucide.dev/sponsor) | Ícones sob licença ISC; não há necessidade de acrescentar uma biblioteca de ícones. |

Antes de qualquer dependência futura: fixar versão, verificar licença comercial vigente, manutenção, segurança, compatibilidade, tamanho transferido e comportamento com movimento reduzido. As versões de navegadores mais antigos e leitores de tela ainda requerem verificação humana, conforme a issue #2.

## V3.3 — gramática de assinatura

- **Travessia:** no desktop os dois planos do hero se aproximam uma vez e as linhas aparecem como conexões; a chamada e os botões não ficam ocultos. Em ponteiro fino e com movimento permitido, a composição responde a um deslocamento limitado do cursor; não há cursor artificial. Em telas de até 760 px a entrada do hero é estática para reduzir trabalho inicial; a seleção e as histórias de produtos continuam com movimentos curtos quando permitidos.
- **Produtos:** cada cena tem um traço próprio — documento, trama e percurso conversacional — que se desenha quando a história entra na tela. O texto, o status e os CTAs não dependem da animação.
- **Seleção:** a troca do fluxo no navegador usa Web Animations API apenas após a escolha do visitante. A navegação por âncoras continua funcional sem JavaScript. Foi removida a leitura forçada de layout usada para reiniciar a animação anterior e o observador genérico de todos os elementos de entrada.
- **Preferências:** CSS deixa uma composição estática em `prefers-reduced-motion`; o JavaScript não inicia movimento de seleção nessa preferência. Sem suporte a observador ou Web Animations, o conteúdo permanece visível.

### Comparação prática GSAP / nativo

Foi inspecionado o pacote oficial **GSAP 3.15.1**, sob a [licença padrão](https://gsap.com/community/standard-license/), que permite o uso considerado aqui e contém restrições específicas para ferramentas de criação visual concorrentes. Os arquivos distribuídos `gsap.min.js` e `ScrollTrigger.min.js` mediram respectivamente 73.357 e 44.683 bytes, ou 28.448 e 17.991 bytes em gzip local (sem tree-shaking). [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) seria útil para linhas do tempo e sincronizações complexas, com configuração de preferências e limpeza por `gsap.matchMedia`.

Para três revelações independentes e um hero curto, CSS/SVG, `IntersectionObserver` e Web Animations resolvem o comportamento sem acrescentar esse custo de download ou dependência. Nenhuma biblioteca de motion foi incluída em produção. Essa é uma decisão para o escopo atual, não uma afirmação de que GSAP seria sempre mais lento. Reavaliar com uma necessidade concreta e orçamento medido.

## V3.4 — órbitas e estados comerciais

O proprietário rejeitou a composição Travessia descrita acima; ela é mantida neste documento como histórico. O hero atual usa o símbolo existente da NIS e três elipses relacionadas à composição aprovada da página de produtos. Pontos percorrem essas elipses em SVG, em até duas voltas; o deslocamento por ponteiro é limitado a 8 px horizontalmente e 6 px verticalmente. Em mobile, sem JavaScript, sem suporte ou com movimento reduzido os pontos ficam estáticos. Ao mudar a preferência, o movimento é interrompido. Não há dependência de runtime adicional nem rolagem controlada.

O seletor conserva a troca discreta iniciada pela escolha, links por hash e todos os resultados sem JavaScript. As linhas das ilustrações representam sequências conceituais, não processamento real; produtos, descrições, status e CTAs nunca dependem da animação.

## V3.5 — CTA e microinterações

No CTA compartilhado, dois pontos percorrem órbitas SVG em ciclos lentos e as linhas variam discretamente de intensidade. O movimento só começa quando o gráfico entra na tela e o navegador suporta os controles SVG; é pausado ao sair da tela, quando a aba fica oculta ou quando o visitante prefere movimento reduzido. Sem JavaScript, sem suporte ou com movimento reduzido, os pontos permanecem estáticos. O cabeçalho muda apenas superfície e sombra ao rolar, mantendo a mesma altura; links e botões recebem respostas curtas de hover e foco. Nenhuma biblioteca foi adicionada.
