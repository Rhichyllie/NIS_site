# Orientações para o site NIS

- Preserve a arquitetura Jinja2 e o site estático gerado em `public/`. Edite `templates/` e `static/`, execute `python render_pages.py` e versione a saída junto com as fontes.
- Não altere `main`, produção ou configurações de infraestrutura sem autorização. Preserve alterações existentes e nunca faça reset destrutivo.
- Respeite os masters de marca, em especial os SVGs originais do Ordume. A identidade NIS e o lockup Tramita ainda dependem de masters aprovados: consulte a issue #3.
- Tramita: demonstração; Ordume: em desenvolvimento; Elotria: em breve. Não afirme clientes, recursos, integrações, resultados, preços ou datas sem comprovação.
- Exemplos de interface são conceituais até haver capturas reais aprovadas. Sem dados pessoais ou segredos em evidências.
- Mantenha navegação e contato utilizáveis sem JavaScript; respeite `prefers-reduced-motion`, foco visível e HTML semântico. Não inclua rastreamento sem revisão de privacidade e autorização.
- Antes de entregar, rode `python render_pages.py` e `python scripts/check_site_v3.py`, teste o fluxo afetado em navegador e registre limites e evidências em `docs/QUALITY-REPORT.md`.
- Atualize documentos e issues existentes sem fechar tarefas cujos critérios não estejam cumpridos.
- V3.4: preserve o hero orbital baseado no símbolo NIS existente, o showcase alternado e o rodapé aprovados; mantenha o CTA compartilhado contextual e os fluxos de produto identificados como conceituais. Registre revisões em [#10](https://github.com/Rhichyllie/NIS_site/issues/10).
