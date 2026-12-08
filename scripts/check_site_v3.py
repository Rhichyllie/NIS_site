"""Offline smoke checks for generated NIS V3 pages; not a browser test."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
from xml.etree import ElementTree
from jinja2 import Environment, FileSystemLoader, select_autoescape

ROOT = Path("public")
PAGES = ["index.html","produtos.html","tramita.html","ordume.html","elotria.html","servicos.html","processos.html","contato.html","gestao-documental.html","erp-para-comercio.html","automacao-de-processos.html"]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.h1 = 0
        self.description = None
        self.canonical = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "h1":
            self.h1 += 1
        if "id" in a:
            assert a["id"] not in self.ids, f"duplicate id {a['id']}"
            self.ids.add(a["id"])
        if tag == "meta" and a.get("name") == "description":
            self.description = a.get("content")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        for key in ("href", "src"):
            if key in a:
                self.links.append(a[key])

parsed = {}
env = Environment(loader=FileSystemLoader("templates"), autoescape=select_autoescape(["html"]), keep_trailing_newline=True)
env.globals["url_for"] = lambda endpoint, filename="": f"/static/{filename}" if endpoint == "static" else ""
for name in PAGES:
    p = Page()
    html = (ROOT / name).read_text(encoding="utf-8")
    assert "{%" not in html, name
    p.feed(html)
    assert p.h1 == 1, name
    assert html == env.get_template(name).render(), f"outdated generated page: {name}"
    assert p.description, f"missing description: {name}"
    expected = "https://www.nisconsultoria.com.br/" + ("" if name == "index.html" else name)
    assert p.canonical == expected, (name, p.canonical)
    parsed[name] = p
assert len({page.description for page in parsed.values()}) == len(PAGES), "duplicate descriptions"
for name, page in parsed.items():
    for link in page.links:
        u = urlsplit(link)
        if u.scheme or u.netloc:
            continue
        target = u.path.lstrip("/") or name
        assert (ROOT / target).is_file(), (name, link)
        if u.fragment and target in parsed:
            assert u.fragment in parsed[target].ids, (name, link)
source_static = Path("static")
published_static = ROOT / "static"
source_files = {p.relative_to(source_static) for p in source_static.rglob("*") if p.is_file()}
published_files = {p.relative_to(published_static) for p in published_static.rglob("*") if p.is_file()}
assert source_files == published_files, f"static file mismatch: {source_files ^ published_files}"
for relative in source_files:
    assert (source_static / relative).read_bytes() == (published_static / relative).read_bytes(), relative
sitemap = ElementTree.parse(ROOT / "sitemap.xml")
urls = {node.text for node in sitemap.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
assert urls == {page.canonical for page in parsed.values()}, "sitemap differs from canonicals"
assert "Sitemap: https://www.nisconsultoria.com.br/sitemap.xml" in (ROOT / "robots.txt").read_text(encoding="utf-8")
print(f"PASS: {len(parsed)} rendered pages; metadata, sitemap, links, headings, fragments and {len(source_files)} static assets in parity.")
