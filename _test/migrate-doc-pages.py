"""One-time move of the old-look document pages onto the current site chrome.

Swaps the header, footer and stylesheet links only. The text inside <main>, the <title>,
the meta description and the canonical link must come out identical (whitespace-normalised),
or the page is not written. Run from the repo root:  python -I _test/migrate-doc-pages.py [--write]
"""
import re, sys, html
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = """404.html boardbound/delete-account.html boardbound/privacy.html boardbound/support.html
boardbound/terms.html homestead-field-guide/privacy-policy.html homestead-field-guide/support.html
homestead-field-guide/terms-of-service.html retold/privacy-policy.html retold/support.html
shortless/privacy-policy.html shortless/support.html tellfolk/privacy-policy.html tellfolk/support.html
wilderness/privacy-policy.html wilderness/support.html""".split()

TEMPLATE = (ROOT / "privacy/index.html").read_text(encoding="utf-8")
HEADER = re.search(r'<a class="skip".*?</header>', TEMPLATE, re.S).group(0)
FOOTER = re.search(r'<footer class="site-footer">.*?</footer>\s*<script>.*?</script>', TEMPLATE, re.S).group(0)
assert "aria-current" not in HEADER
# document pages belong to an app, so the Apps tab is the current section (404 has none)
HEADER_APPS = HEADER.replace('<a href="/apps/">Apps</a>', '<a href="/apps/" aria-current="page">Apps</a>')
assert HEADER_APPS.count('aria-current') == 2

CSS = ('<link rel="preload" href="/assets/fonts/atkinson-next.woff2" as="font" type="font/woff2" crossorigin>\n'
       '<link rel="preload" href="/assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>\n'
       '<link rel="stylesheet" href="/assets/base.css">\n<link rel="stylesheet" href="/assets/theme-a.css">\n'
       '<link rel="stylesheet" href="/assets/extra.css">\n<link rel="stylesheet" href="/assets/doc.css">')


class Text(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.out = []; self.skip = 0
    def handle_starttag(self, t, a):
        if t in ("script", "style"): self.skip += 1
    def handle_endtag(self, t):
        if t in ("script", "style"): self.skip -= 1
    def handle_data(self, d):
        if not self.skip: self.out.append(d)


def text(fragment):
    p = Text(); p.feed(fragment); return " ".join("".join(p.out).split())


def facts(doc):
    main = re.search(r"<main[^>]*>(.*)</main>", doc, re.S).group(1)
    get = lambda rx: (m.group(1) if (m := re.search(rx, doc, re.S)) else None)
    return {"main": text(main), "title": get(r"<title>(.*?)</title>"),
            "desc": get(r'<meta name="description" content="([^"]*)"'),
            "canonical": get(r'<link rel="canonical" href="([^"]*)"'),
            "hrefs": re.findall(r'href="([^"]*)"', main)}


def migrate(rel, doc):
    is404 = rel == "404.html"
    # head: drop the old stylesheet, inline style blocks and font preloads; add the current set
    doc = re.sub(r'\s*<link rel="stylesheet" href="/assets/site.css">', "", doc)
    doc = re.sub(r'\s*<link rel="preload" href="/assets/fonts/[^"]+" as="font"[^>]*>', "", doc)
    doc = re.sub(r"\s*<style>.*?</style>", "", doc, flags=re.S)
    doc = doc.replace("</head>", CSS + "\n</head>", 1)
    # header: replace the old one, or add one where the page had none
    new_header = HEADER if is404 else HEADER_APPS
    if "<header" in doc:
        doc = re.sub(r'(<a class="skip-link"[^>]*>[^<]*</a>\s*)?<header class="site-header">.*?</header>',
                     lambda m: new_header, doc, count=1, flags=re.S)
    else:
        doc = re.sub(r"<body>", lambda m: "<body>\n" + new_header, doc, count=1)
    # the product tab row's Overview now goes to the product page itself
    doc = doc.replace('href="/#wilderness">Overview', 'href="/wilderness/">Overview')
    # main: give it the skip target, and the document card where it had none
    doc = re.sub(r"<main>", '<main id="main">', doc, count=1)
    if not re.search(r'<main id="main">\s*<div class="page">', doc):
        doc = re.sub(r'<main id="main">(.*)</main>', lambda m: '<main id="main">\n<div class="page">' + m.group(1) + "</div>\n</main>", doc, count=1, flags=re.S)
    # footer: replace the old one (and its trailing scripts), or add one
    tail_scripts = ('<script defer src="/assets/notfound-scene.js"></script><script defer src="/assets/holiday.js"></script>\n' if is404 else "")
    tail = FOOTER + "\n" + tail_scripts + '<script type="module" src="/assets/search.js"></script>\n<script defer src="/assets/header-reveal.js"></script>\n</body>'
    if '<footer class="site-footer">' in doc:
        doc = re.sub(r'<footer class="site-footer">.*</body>', lambda m: tail, doc, count=1, flags=re.S)
    elif re.search(r'</main>\s*<footer class="footer">\s*<p>&copy; 2026 Martin Apps LLC\.</p>\s*</footer>', doc):
        # Retold/Tellfolk: a one-line copyright footer; the site footer carries the same line
        doc = re.sub(r'</main>\s*<footer class="footer">.*?</footer>\s*</body>', lambda m: "</main>\n" + tail, doc, count=1, flags=re.S)
    else:
        doc = re.sub(r"</main>\s*</body>", lambda m: "</main>\n" + tail, doc, count=1, flags=re.S)
    return doc


def main():
    write = "--write" in sys.argv
    bad = 0
    for rel in PAGES:
        p = ROOT / rel
        raw = p.read_bytes(); crlf = b"\r\n" in raw
        old = raw.decode("utf-8").replace("\r\n", "\n")
        new = migrate(rel, old)
        a, b = facts(old), facts(new)
        b_hrefs = [h.replace("/wilderness/", "/#wilderness") if h == "/wilderness/" else h for h in b["hrefs"]]
        problems = [k for k in ("main", "title", "desc", "canonical") if a[k] != b[k]]
        if a["hrefs"] != b_hrefs: problems.append("hrefs")
        if "site.css" in new or new.count("<header") != 1 or new.count("<footer") != 1 or 'foot-cols' not in new or new.count('id="main"') != 1:
            problems.append("structure")
        if problems:
            bad += 1; print(f"FAIL {rel}: {problems}")
            continue
        print(f"ok   {rel}")
        if write:
            p.write_bytes((new.replace("\n", "\r\n") if crlf else new).encode("utf-8"))
    print(f"{len(PAGES) - bad}/{len(PAGES)} pass" + ("" if write else " (dry run)"))
    sys.exit(1 if bad else 0)


main()
