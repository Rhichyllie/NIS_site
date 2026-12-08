from pathlib import Path
import shutil
from jinja2 import Environment, FileSystemLoader, select_autoescape

TEMPLATE_DIR = Path("templates")
OUTPUT_DIR = Path("public")
STATIC_DIR = Path("static")
PUBLIC_STATIC_DIR = OUTPUT_DIR / "static"
PAGES = [
    "index.html",
    "produtos.html",
    "tramita.html",
    "ordume.html",
    "elotria.html",
    "servicos.html",
    "processos.html",
    "contato.html",
    "gestao-documental.html",
    "erp-para-comercio.html",
    "automacao-de-processos.html"
]
OUTPUT_DIR.mkdir(exist_ok=True)
env = Environment(loader=FileSystemLoader(TEMPLATE_DIR), autoescape=select_autoescape(["html"]), keep_trailing_newline=True)
env.globals["url_for"] = lambda endpoint, filename="": f"/static/{filename}" if endpoint == "static" else ""
for stale_page in OUTPUT_DIR.glob("*.html"):
    if stale_page.name not in PAGES:
        stale_page.unlink()
for page in PAGES:
    html = env.get_template(page).render()
    # Consistent output on Windows and Unix, regardless of the host newline.
    with (OUTPUT_DIR / page).open("w", encoding="utf-8", newline="\n") as output:
        output.write(html)
    print(f"[OK] {page}")
# Keep discovery files reproducible and scoped to the production canonical host.
origin = "https://www.nisconsultoria.com.br"
urls = [f"{origin}/" if page == "index.html" else f"{origin}/{page}" for page in PAGES]
sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
sitemap += ''.join(f'  <url><loc>{url}</loc></url>\n' for url in urls) + '</urlset>\n'
(OUTPUT_DIR / "sitemap.xml").write_bytes(sitemap.encode("utf-8"))
(OUTPUT_DIR / "robots.txt").write_bytes(f"User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n".encode("utf-8"))
if PUBLIC_STATIC_DIR.exists():
    shutil.rmtree(PUBLIC_STATIC_DIR)
shutil.copytree(STATIC_DIR, PUBLIC_STATIC_DIR)
# Preserve the old favicon asset for legacy clients; new pages explicitly use the V3 SVG.
if (STATIC_DIR / "favicon.ico").exists():
    shutil.copy2(STATIC_DIR / "favicon.ico", OUTPUT_DIR / "favicon.ico")
