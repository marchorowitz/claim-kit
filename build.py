#!/usr/bin/env python3
"""Build the Claim Kit website from the Markdown files in this repo.

Run:  pip install markdown  &&  python3 build.py
Every .md file becomes an .html page next to it (README.md becomes index.html,
or start.html at the top level). The homepage comes from site/home.html.
Edit the Markdown, run this, and commit both.
"""
import html, os, re
import markdown

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = "https://github.com/marchorowitz/claim-kit"

GUIDES = [  # (file, short title, group)
    ("01-shopping-for-insurance", "Shopping for home insurance", "Before a disaster"),
    ("02-insurance-checkup", "Insurance checkup", "Before a disaster"),
    ("03-first-72-hours", "The first 72 hours", "After a disaster"),
    ("04-understand-your-policy", "Understand your policy", "After a disaster"),
    ("05-organize-your-claim-file", "Set up your claim file", "After a disaster"),
    ("06-ale", "ALE: your living costs", "After a disaster"),
    ("07-money-and-budget", "Money and budgeting", "After a disaster"),
    ("08-contents-inventory", "The contents inventory", "After a disaster"),
    ("09-working-with-your-adjuster", "Working with your adjuster", "After a disaster"),
    ("10-smoke-water-and-mold", "Smoke, water, mold and toxins", "After a disaster"),
    ("11-when-to-get-help", "When to get help", "After a disaster"),
]
GUIDE_BLURBS = {
    "01-shopping-for-insurance": "Hazard maps, your home's age, and comparing quotes on what matters.",
    "02-insurance-checkup": "Is your coverage enough? Raise it as rebuild costs climb.",
    "03-first-72-hours": "What to do now that's hard to do later.",
    "04-understand-your-policy": "Coverage A, B, C, D, ALE, code upgrades and the fine print.",
    "05-organize-your-claim-file": "Pick one cloud home your AI can reach, then the three trackers.",
    "06-ale": "Getting rent, meals and mileage paid.",
    "07-money-and-budget": "Your baseline, separate buckets, and a monthly money check.",
    "08-contents-inventory": "Room by room, with AI doing the heavy lifting.",
    "09-working-with-your-adjuster": "Everything in writing, and calm answers to common moves.",
    "10-smoke-water-and-mold": "Hidden damage: testing, drying, clearance and keeping ALE going.",
    "11-when-to-get-help": "Public adjusters, attorneys, experts and free help.",
}
NAV = [("index.html", "Home"), ("start.html", "Get started"), ("guides/index.html", "Guides"),
       ("templates/letters/index.html", "Letters"), ("checklists/index.html", "Checklists"),
       ("prompts/index.html", "Prompts"), ("playbook/index.html", "Playbook")]
SECTION_FOR = {"guides": "guides/index.html", "templates": "templates/letters/index.html",
               "checklists": "checklists/index.html", "prompts": "prompts/index.html",
               "playbook": "playbook/index.html"}
SKIP_DIRS = {".git", "site", "assets", "node_modules"}


def out_name(rel_md):
    d, f = os.path.split(rel_md)
    if f == "README.md":
        return os.path.join(d, "index.html") if d else "start.html"
    return os.path.join(d, f[:-3] + ".html")


def rewrite_links(body, src_dir):
    def fix(m):
        href = m.group(1)
        if re.match(r"^(https?:|mailto:|#)", href):
            return m.group(0)
        path, _, frag = href.partition("#")
        target = os.path.normpath(os.path.join(src_dir, path))
        if path.endswith(".md"):
            new = os.path.relpath(out_name(target), src_dir or ".")
        elif path.endswith("/") or os.path.isdir(os.path.join(ROOT, target)):
            new = os.path.relpath(os.path.join(target, "index.html"), src_dir or ".")
        else:
            return m.group(0)
        return 'href="%s%s"' % (new.replace(os.sep, "/"), ("#" + frag) if frag else "")
    return re.sub(r'href="([^"]+)"', fix, body)


def nav_html(prefix, current):
    out = ['<nav aria-label="Main">']
    for href, label in NAV:
        cur = ' aria-current="page"' if href == current else ""
        out.append('<a href="%s%s"%s>%s</a>' % (prefix, href, cur, label))
    out.append('<a href="%s">GitHub</a></nav>' % REPO)
    return "".join(out)


def sidebar(prefix, current_guide):
    out, group = ['<aside class="side" aria-label="Guides">'], None
    for i, (slug, title, g) in enumerate(GUIDES, 1):
        if g != group:
            if group:
                out.append("</ol>")
            out.append("<h2>%s</h2><ol>" % g)
            group = g
        cur = ' aria-current="page"' if slug == current_guide else ""
        out.append('<li><a href="%sguides/%s.html"%s><span class="n">%02d</span>%s</a></li>'
                   % (prefix, slug, cur, i, html.escape(title)))
    out.append('</ol><h2>State notes</h2><ol><li><a href="%sguides/state-notes/california.html"%s>'
               '<span class="n">CA</span>California</a></li></ol></aside>'
               % (prefix, ' aria-current="page"' if current_guide == "california" else ""))
    return "".join(out)


def pager(prefix, slug):
    slugs = [g[0] for g in GUIDES]
    if slug not in slugs:
        return ""
    i = slugs.index(slug)
    parts = ['<nav class="pager" aria-label="Previous and next guide">']
    if i > 0:
        parts.append('<a href="%sguides/%s.html"><span>Previous</span>%s</a>' % (prefix, GUIDES[i-1][0], GUIDES[i-1][1]))
    if i < len(GUIDES) - 1:
        parts.append('<a class="next" href="%sguides/%s.html"><span>Next</span>%s</a>' % (prefix, GUIDES[i+1][0], GUIDES[i+1][1]))
    parts.append("</nav>")
    return "".join(parts)


PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Claim Kit</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="{prefix}assets/site.css">
<link rel="stylesheet" href="{prefix}assets/a11y.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="a11y" role="region" aria-label="Reading options"><div class="wrap">
  <div class="grp" role="group" aria-label="Text size"><span class="lbl">Text size</span><button type="button" data-size="1" aria-label="Normal text">A</button><button type="button" data-size="2" aria-label="Larger text" style="font-size:16px">A</button><button type="button" data-size="3" aria-label="Largest text" style="font-size:19px">A</button></div>
  <button type="button" id="ck-contrast" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>High contrast</button>
  <button type="button" id="ck-listen" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>Listen</span></button>
  <a class="btn" href="{prefix}read-in-your-language.html" lang="es"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span lang="en">Language</span> · Idioma · 语言</a>
</div></div>
<header><div class="wrap nav">
  <a class="brand" href="{prefix}index.html"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="3" width="20" height="22" rx="2"/><path d="M9 10h10M9 15h10M9 20h6"/></svg>Claim Kit</a>
  {nav}
</div></header>
<main class="wrap layout" id="main">
{side}
<article>
{copyall}
{body}
{pager}
<p class="meta">Something wrong or out of date? <a href="{repo}/blob/main/{src}">Suggest a fix on GitHub</a>. Claim Kit is a free self-help tool, not legal advice. <a href="{prefix}DISCLAIMER.html">Disclaimer</a>.</p>
</article>
</main>
<footer><div class="wrap">
  <span>Claim Kit · open source (<a href="{prefix}LICENSE.html">CC BY-SA 4.0</a>), community maintained</span>
  <span>A project by Marc Horowitz · Los Angeles</span>
</div></footer>
<script>
document.querySelectorAll('article blockquote').forEach(function(q){{
  q.classList.add('prompt');
  var l=document.createElement('span'); l.className='prompt-label'; l.textContent='Prompt'; q.prepend(l);
  var b=document.createElement('button'); b.type='button'; b.className='copy'; b.textContent='Copy';
  b.addEventListener('click',function(){{
    var t=Array.from(q.querySelectorAll('p')).map(function(p){{return p.innerText}}).join('\\n\\n');
    navigator.clipboard.writeText(t).then(function(){{b.textContent='Copied'; setTimeout(function(){{b.textContent='Copy'}},1600)}},function(){{b.textContent='Select and copy'}});
  }});
  q.append(b);
}});
var all=document.getElementById('copy-all');
if(all){{all.addEventListener('click',function(){{
  var hr=document.querySelector('article hr'); var t=[]; var n=hr?hr.nextElementSibling:null;
  while(n && !n.classList.contains('pager') && !n.classList.contains('meta')){{t.push(n.innerText); n=n.nextElementSibling;}}
  navigator.clipboard.writeText(t.join('\\n\\n')).then(function(){{all.textContent='Copied'}},function(){{all.textContent='Select the text below and copy it'}});
}});}}
</script>
<script src="{prefix}assets/a11y.js"></script>
</body>
</html>
"""


def render(rel_md):
    src_dir = os.path.dirname(rel_md)
    text = open(os.path.join(ROOT, rel_md), encoding="utf-8").read()
    body = markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])
    body = re.sub(r"<table>", '<div class="table"><table>', body).replace("</table>", "</table></div>")
    body = rewrite_links(body, src_dir)
    m = re.search(r"<h1>(.*?)</h1>", body)
    title = re.sub("<[^>]+>", "", m.group(1)) if m else os.path.basename(rel_md)
    out = out_name(rel_md)
    depth = out.count(os.sep)
    prefix = "../" * depth
    top = rel_md.split(os.sep)[0]
    slug = os.path.basename(rel_md)[:-3]
    is_guide = top == "guides"
    current_nav = SECTION_FOR.get(top, "start.html" if rel_md == "README.md" else "")
    page = PAGE.format(
        title=html.escape(title), prefix=prefix, nav=nav_html(prefix, current_nav),
        side=sidebar(prefix, slug if is_guide else None) if (is_guide or rel_md == "README.md") else "",
        copyall='<button type="button" class="copy-all" id="copy-all">Copy the instructions</button>' if rel_md == "SYSTEM_PROMPT.md" else "",
        body=body, pager=pager(prefix, slug) if is_guide else "", repo=REPO, src=rel_md.replace(os.sep, "/"))
    with open(os.path.join(ROOT, out), "w", encoding="utf-8") as f:
        f.write(page)
    return out


def index_page(rel_dir, title, intro, items):
    """Simple listing page for a folder without a README."""
    md = "# %s\n\n%s\n\n" % (title, intro)
    tmp = os.path.join(rel_dir, "README.md")
    lis = "".join('<li><a href="%s">%s</a></li>' % (h, html.escape(t)) for h, t in items)
    body_md = md + '<ul class="cards">%s</ul>\n' % lis
    path = os.path.join(ROOT, tmp)
    existed = os.path.exists(path)
    if existed:
        return
    with open(path, "w", encoding="utf-8") as f:
        f.write(body_md)
    try:
        render(tmp)
    finally:
        os.remove(path)


def first_heading(path):
    for line in open(path, encoding="utf-8"):
        if line.startswith("# "):
            return line[2:].strip()
    return os.path.basename(path)


def main():
    built = []
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in files:
            if f.endswith(".md"):
                built.append(render(os.path.relpath(os.path.join(d, f), ROOT)))
    # listing pages
    guides = [("%s.html" % s, "%02d · %s" % (i, t)) for i, (s, t, g) in enumerate(GUIDES, 1)]
    guides.append(("state-notes/california.html", "State notes: California"))
    index_page("guides", "Guides", "Plain English, in the order you'll need it. Start with the first two **before** anything goes wrong.", guides)
    letters = sorted(f for f in os.listdir(os.path.join(ROOT, "templates/letters")) if f.endswith(".md"))
    index_page("templates/letters", "Letter templates",
               "Fill-in-the-blank letters for common situations. Paste one into your AI with your details and ask it to fill in the rest from your claim file.",
               [(f[:-3] + ".html", first_heading(os.path.join(ROOT, "templates/letters", f))) for f in letters])
    ck = sorted(os.listdir(os.path.join(ROOT, "checklists")))
    items = []
    for f in ck:
        if f.endswith(".md"):
            items.append((f[:-3] + ".html", first_heading(os.path.join(ROOT, "checklists", f))))
        elif f.endswith(".csv"):
            items.append((f, f.replace("-", " ").replace(".csv", "").capitalize() + " (spreadsheet, .csv)"))
        elif f.endswith(".xlsx"):
            items.insert(0, (f, f.replace("-", " ").replace(".xlsx", "").capitalize() + " workbook (Excel / Google Sheets, with cover page, depreciation and photos)"))
    index_page("checklists", "Checklists and trackers",
               "Shot lists and document lists, plus spreadsheet templates. They download and open in Google Sheets, Excel or Numbers.", items)
    # homepage
    home = open(os.path.join(ROOT, "site/home.html"), encoding="utf-8").read()
    half = (len(GUIDES) + 1) // 2
    cols = []
    for chunk in (GUIDES[:half], GUIDES[half:]):
        rows = "".join(
            '<a href="guides/%s.html"><span class="tag">%s</span><strong>%s</strong><span class="d">%s</span></a>'
            % (s, "Before" if g.startswith("Before") else "After", html.escape(t), html.escape(GUIDE_BLURBS[s]))
            for s, t, g in chunk)
        cols.append('<div class="list">%s</div>' % rows)
    home = home.replace("{{GUIDE_LISTS}}", '<div class="split">%s</div>' % "".join(cols))
    home = home.replace("{{NAV}}", nav_html("", "index.html"))
    open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8").write(home)
    print("built %d pages + listings + index.html" % len(built))


if __name__ == "__main__":
    main()
