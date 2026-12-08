"""Offline smoke checks for generated NIS V3 pages; not a browser test."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit

ROOT = Path("public")
PAGES = ["index.html","produtos.html","tramita.html","ordume.html","elotria.html","servicos.html","processos.html","contato.html"]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.h1 = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "h1":
            self.h1 += 1
        if "id" in a:
            assert a["id"] not in self.ids, f"duplicate id {a['id']}"
            self.ids.add(a["id"])
        for key in ("href", "src"):
            if key in a:
                self.links.append(a[key])

parsed = {}
for name in PAGES:
    p = Page()
    html = (ROOT / name).read_text(encoding="utf-8")
    assert "{%" not in html, name
    p.feed(html)
    assert p.h1 == 1, name
    parsed[name] = p
for name, page in parsed.items():
    for link in page.links:
        u = urlsplit(link)
        if u.scheme or u.netloc:
            continue
        target = u.path.lstrip("/") or name
        assert (ROOT / target).is_file(), (name, link)
        if u.fragment and target in parsed:
            assert u.fragment in parsed[target].ids, (name, link)
for f in (ROOT / "static/v3").iterdir():
    assert f.read_bytes() == (Path("static/v3") / f.name).read_bytes(), f
print(f"PASS: {len(parsed)} pages; internal links, headings, fragments and V3 asset parity.")
