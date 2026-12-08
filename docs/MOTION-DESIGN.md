# Movimento NIS V3.2

O conceito interno NIS Flux representa uma informação passando por etapas. A linha do hero é traçada uma vez; o seletor revela a alternativa escolhida e seus passos em sequência; elementos editoriais podem receber uma entrada curta ao aparecer. Os rótulos continuam legíveis e a sequência é compreensível sem movimento. Não há controle da rolagem nem animação infinita.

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
