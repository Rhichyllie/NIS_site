# NIS Site Institucional

[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)
[![Site estático](https://img.shields.io/badge/site-estatico-42505E)](https://www.nisconsultoria.com.br)
[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Jinja2](https://img.shields.io/badge/templates-Jinja2-B41717)](https://jinja.palletsprojects.com/)

Site institucional da **NIS - Negócios, Inovações e Soluções LTDA**.

O projeto é um site estático gerado a partir de templates Jinja2 e assets locais. A versão final publicada fica em `public/`, que também é o diretório de saída usado pela Vercel.

URL institucional: [www.nisconsultoria.com.br](https://www.nisconsultoria.com.br)

## Estrutura

```text
.
|-- templates/        # Templates fonte
|-- static/           # CSS, JS, imagens, vídeos e ícones fonte
|-- public/           # Build estático gerado para deploy
|-- render_pages.py   # Gerador estático
|-- requirements.txt  # Dependências Python do build
|-- vercel.json       # Configuração de deploy Vercel
`-- README.md
```

## Páginas da candidata V3.2

Além da página inicial, produtos, serviços, método e contato, a candidata inclui páginas de Tramita, Ordume e Elotria e três páginas por intenção: gestão documental, ERP para comércio e automação de processos. Consulte [NIS V3](docs/WEBSITE-V3.md) para identidade, status dos produtos, decisões e aceite.

## Requisitos

- Python 3.11 ou superior
- Dependências listadas em `requirements.txt`

## Rodar Localmente

Instale as dependências:

```bash
python -m pip install -r requirements.txt
```

Gere o build estático:

```bash
python render_pages.py
```

Sirva a pasta `public/` localmente:

```bash
cd public
python -m http.server 8000
```

Acesse:

```text
http://localhost:8000
```

Para repetir a matriz V3.3 no Windows, sirva `public/` na porta 8765 e instale as ferramentas isoladamente em `tmp/` (não são dependências de produção):

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory public
# Em outro terminal, no diretório do repositório:
npm install --prefix tmp/browser-tools --no-save playwright@1.65.2
npm install --prefix tmp/a11y-tools --no-save @axe-core/playwright@4.11.0
$env:PLAYWRIGHT_BROWSERS_PATH = (Join-Path (Get-Location) 'tmp/browser-binaries')
node tmp/browser-tools/node_modules/playwright/cli.js install firefox webkit
$env:NIS_PLAYWRIGHT_MODULE = (Resolve-Path 'tmp/browser-tools/node_modules/playwright').Path
$env:NIS_AXE_MODULE = (Resolve-Path 'tmp/a11y-tools/node_modules/@axe-core/playwright').Path
node scripts/browser-multiengine.cjs
node scripts/accessibility-audit.cjs
```

O runner usa Google Chrome instalado para Chromium. Os resultados ficam em `docs/evidence/`; não execute mensagens reais de WhatsApp durante os testes.

## Fluxo de Edição

1. Edite templates em `templates/` e os assets V3 em `static/v3/`.
2. Edite assets fonte em `static/`.
3. Rode `python render_pages.py`.
4. Valide o resultado em `public/` e execute `python scripts/check_site_v3.py`.
5. Revise o diff e atualize a branch de desenvolvimento e o PR com `public/` atualizado. Não faça merge nem publique produção sem autorização.

## Deploy na Vercel

Este repositório está preparado para deploy estático na Vercel.

Configuração usada:

- Build Command: `echo "Using committed public directory"`
- Install Command: `echo "Skipping install"`
- Output Directory: `public`
- Framework Preset: `Other`

O arquivo `vercel.json` já declara esses parâmetros.

## Checklist Antes de Publicar

- Rodar `python render_pages.py`.
- Confirmar que `public/index.html`, `public/servicos.html`, `public/processos.html` e `public/contato.html` existem.
- Confirmar que `public/static/` foi atualizado.
- Testar links internos principais.
- Conferir CTAs de WhatsApp, LinkedIn e e-mail.
- Confirmar que `public/favicon.ico` existe.
- Confirmar que não há arquivos temporários no `git status`.

## Revisão e continuidade

O PR de desenvolvimento é o local de revisão. Consulte [qualidade](docs/QUALITY-REPORT.md), [crescimento comercial](docs/COMMERCIAL-GROWTH.md) e [pendências](docs/ROADMAP.md). A promoção para produção e alterações de infraestrutura exigem autorização separada.
