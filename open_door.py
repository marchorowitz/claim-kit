"""Apply the Open Door templates to Claim Kit's generated HTML."""
import hashlib
import html
import json
import posixpath
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent

# Use search.js's existing rendered-input path. The visible example can wrap on phones.
CLAIM_SEARCH = """<div class="ck-search" data-prefix="" data-rendered="true">
<label for="ck-q0">What's happening with your claim?</label>
<div class="search-frame ck-query">
  <i aria-hidden="true"></i>
  <input type="search" id="ck-q0" autocomplete="off" placeholder="For example: my bank has my check" aria-describedby="ck-q0-h">
  <span class="wrapped-example" aria-hidden="true">For example: my bank has my check</span>
</div>
<p id="ck-q0-h" class="ck-search-hint">Type it in your own words. What you type stays on this device.</p>
<p class="ck-search-status" role="status" aria-live="polite"></p>
<ul class="ck-search-results"></ul>
</div>"""

def versioned(relative):
    data = (ROOT / relative).read_bytes()
    return relative + "?v=" + hashlib.sha256(data).hexdigest()[:8]

def stamp_images(page, path):
    """Add a fingerprint to every image the page shows or links to, so a changed picture is never served from a browser's old copy."""
    folder = (ROOT / path).parent
    def stamp(match):
        attr, url = match.group(1), match.group(2)
        target = (folder / url).resolve() if not url.startswith("/") else (ROOT / url.lstrip("/"))
        if not target.is_file():
            return match.group(0)
        return '%s="%s?v=%s"' % (attr, url, hashlib.sha256(target.read_bytes()).hexdigest()[:8])
    return re.sub(r'\b(src|href)="((?!https?:|//|data:)[^"?#]+\.(?:png|jpe?g|webp|gif))"', stamp, page)

def icon_links(prefix=""):
    def item(rel, name, attributes=""):
        return '<link rel="%s"%s href="%s%s">' % (rel, attributes, prefix, versioned(name))
    lines = [item("icon", "favicon.ico", ' type="image/x-icon" sizes="16x16 32x32 48x48"')]
    # Give the native optical drawings exact sizes, so the browser selects them for small slots.
    for size in (192, 32, 16):
        for suffix, mode in (("", "light"), ("-dark", "dark")):
            lines.append(item("icon", f"assets/favicon-{size}{suffix}.png",
                              f' type="image/png" sizes="{size}x{size}" media="(prefers-color-scheme: {mode})"'))
    lines += [item("apple-touch-icon", "apple-touch-icon.png", ' sizes="180x180"'),
              item("apple-touch-icon", "apple-touch-icon-dark.png", ' sizes="180x180" media="(prefers-color-scheme: dark)"'),
              item("manifest", "site.webmanifest"),
              '<meta name="theme-color" media="(prefers-color-scheme: light)" content="#0F1F18">',
              '<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0F1F18">']
    return "\n".join(lines)

def home_roadmap(phases):
    rows = []
    for phase, (name, intro, tasks) in enumerate(phases, 1):
        steps = []
        for n, (title, time, link) in enumerate(tasks, 1):
            label = html.escape(title, quote=True)
            steps.append(f'<li><label class="check-hit"><input type="checkbox" class="road-check" data-key="p{phase}-t{n}" aria-label="Mark done: {label}"></label>'
                         f'<a href="{html.escape(link, quote=True)}"><span>{html.escape(title)}</span><span class="time">{html.escape(time)}</span></a></li>')
        rows.append(f'<details class="branch"><summary><h3><span class="branch-label">Phase {phase}</span>'
                    f'<span class="branch-name">{html.escape(name)}</span><span class="branch-count">{len(tasks)} steps</span></h3></summary>'
                    f'<div class="branch-content"><p>{html.escape(intro)}</p><ol id="phase-steps-{phase}">{"".join(steps)}</ol></div></details>')
    return "\n".join(rows)

def local_links(markup, path):
    """Resolve the approved design's same-site links relative to this page."""
    directory = posixpath.dirname(path) or "."
    def replace(match):
        attr, value = match.groups()
        url = urlsplit(value)
        dest = url.path.lstrip("/") or "index.html"
        if dest == path and url.fragment:
            target = "#" + url.fragment
        else:
            target = posixpath.relpath(dest, directory)
            if url.query:
                target += "?" + url.query
            if url.fragment:
                target += "#" + url.fragment
        return attr + '="' + target + '"'
    return re.sub(r'\b(href|src)="(https://theclaimkit\.com/[^"]*)"', replace, markup)

# Drawings: which page gets which. The files are white-on-clear masks in assets/art; the page inks them in its own colour.
# Each has a second cut for dark pages (name-dark.png) where the object is the light part and the engraving is cut into it,
# so shading still reads as shading when the ink is pale. The coloured cuts (name-colour.png, name-dark-colour.png) are what
# readers normally see: maroon for the part that matters most, gold for paper, wood and brass, sage for glass, steel and water.
ART_SIZE={"house":[380,341],"camera":[380,286],"folder":[380,343],"clipboard":[306,380],"hardhat":[380,201],"keys":[337,380],"phone":[236,380],"calendar":[369,380],"suitcase":[380,342],"magnifier":[335,380],"envelope":[380,276],"coins":[380,256],"hammer":[335,380],"drop":[300,380],"scales":[380,344],"flag":[274,380],"document":[300,380],"umbrella":[318,380],"lifebuoy":[319,380],"signpost":[267,380],"book":[380,317],"bubble":[380,377],"pin":[380,369],"pen":[314,380]}
ART={
    "guides/01-shopping-for-insurance.html":"umbrella","guides/02-insurance-checkup.html":"clipboard","guides/03-first-72-hours.html":"calendar",
    "guides/04-understand-your-policy.html":"document","guides/05-organize-your-claim-file.html":"folder","guides/06-ale.html":"suitcase",
    "guides/07-money-and-budget.html":"coins","guides/08-contents-inventory.html":"camera","guides/09-working-with-your-adjuster.html":"phone",
    "guides/10-smoke-water-and-mold.html":"drop","guides/11-when-to-get-help.html":"scales","guides/build-your-team.html":"hardhat",
    "guides/check-the-estimate.html":"magnifier","guides/empty-house.html":"house","guides/if-you-rent.html":"keys",
    "guides/money-help-and-relief.html":"lifebuoy","guides/rebuild.html":"hammer","guides/warning-signs.html":"flag",
    "before.html":"umbrella","mid-claim.html":"folder","standing-home.html":"house","denied.html":"document","two-year-checkup.html":"calendar",
    "templates/letters/index.html":"pen","checklists/index.html":"clipboard",
    "guides/state-notes/index.html":"pin","guides/state-notes/california.html":"pin","guides/state-notes/florida.html":"pin",
    "roadmap.html":"signpost","words.html":"book","set-up-your-ai.html":"bubble","prompts/index.html":"bubble",
    "checklists/photo-shot-list.html":"camera","checklists/documents-to-collect.html":"folder","eaton.html":"house","palisades.html":"house","who-do-i-need.html":"hardhat",
    "templates/letters/01-request-certified-policy.html":"pen","templates/letters/02-request-written-explanation.html":"pen","templates/letters/03-contents-inventory-extension.html":"pen","templates/letters/04-ale-submission-cover.html":"pen","templates/letters/05-scope-reinspection.html":"pen","templates/letters/06-call-recap.html":"pen","templates/letters/07-code-upgrade-request.html":"pen","templates/letters/08-testing-and-clearance-request.html":"pen","templates/letters/09-mortgage-release-plan.html":"pen","templates/letters/10-mortgage-let-me-handle-claim.html":"pen","templates/letters/11-ale-extension-request.html":"pen",
}
def art_span(name, prefix="", cls=""):
    w,h=ART_SIZE[name]
    def url(file): return prefix+versioned("assets/art/"+file+".png")   # set on the element, not through a CSS variable, so it is read from the page
    def picture(file, k): return f'<i class="{k}" style="background-image:url({url(file)})"></i>'
    def mask(file, k):
        u=url(file); return f'<i class="{k}" style="-webkit-mask-image:url({u});mask-image:url({u})"></i>'
    # Two coloured cuts (light page, dark page), and the two one-ink cuts that high contrast falls back to.
    return (f'<span class="ck-art {cls}" aria-hidden="true" style="--ar:{w}/{h}">'
            +picture(name+"-colour","ck-art-lc")+picture(name+"-dark-colour","ck-art-dc")+mask(name,"ck-art-l")+mask(name+"-dark","ck-art-d")+'</span>')

def header(path, original_nav=""):
    chrome = (ROOT / "site/open-door-header.html").read_text()
    if original_nav:
        chrome = re.sub(r'(<nav\b[^>]*>).*?(</nav>)', lambda m: m[1]+original_nav+m[2], chrome, count=1, flags=re.S)
    chrome = chrome.replace("{{PREFIX}}", "../" * path.count("/") if not path.startswith("404") else "/")
    return local_links(chrome, path)

def week_main(main):
    article = re.search(r'<article[^>]*>(.*?)</article>', main, re.S)[1].strip()
    opening = re.match(r'(<h1\b.*?</h1>)\s*<p>(.*?)</p>\s*<p>(.*?)</p>\s*(<p>.*?</p>)\s*(<details class="jump".*?</details>)(.*)',article,re.S)
    title, intro, help_line, glossary, jump, body = opening.groups()
    help_link=re.search(r'<a href="([^"]+)">',help_line)[1]
    button='<a class="week-today" href="'+help_link+'">'+re.sub(r'</?a\b[^>]*>','',help_line)+'</a>'
    footer_at=body.index('<footer class="page-end">')
    steps,footer=body[:footer_at],body[footer_at:]
    def details(match):
        original=match[1].strip()
        content=original
        if content.startswith("<p>") and content.endswith("</p>") and content.count("<p>")==1:
            content=content[3:-4].strip()
        pieces=re.fullmatch(r'(<strong>.*?</strong>(?:\s*<em>.*?</em>)?)\s*(.*)',content,re.S)
        if not pieces or len(html.unescape(re.sub(r'<[^>]+>', '',pieces[2])).strip()) < 90:
            return match[0]
        lead, detail=pieces.groups()
        return '<li>'+lead+' <details class="more"><summary>How, and why it matters</summary><div>'+detail+'</div></details></li>'
    def numbered(group):
        ol=group[0].replace('<ol','<ol class="week-steps"',1)
        return re.sub(r'<li>(.*?)</li>',details,ol,flags=re.S)

    steps=re.sub(r'<ol\b[^>]*>.*?</ol>',numbered,steps,flags=re.S)
    sections=['<section>'+part+'</section>' for part in re.split(r'(?=<h2\b)',steps) if part.strip()]
    return ('<main id="main" tabindex="-1"><div class="week-hero"><div class="wrap">'+title+'<div class="week-introduction"><p class="lead">'+intro+'</p>'+button+glossary.replace('<p>','<p class="gloss">',1)+'</div></div></div>'
            '<div class="wrap week-grid"><aside class="week-rail">'+jump+'<button type="button" class="all-detail" aria-pressed="false">Show all the detail</button></aside>'
            '<article class="week-body">'+''.join(sections)+footer.replace('class="page-end"','class="page-end week-end"',1)+'</article></div></main>')

def article_main(main, kind):
    """Give guides and standalone articles the same reading column and headings."""
    layout = f'<main class="sample-layout {kind}-layout" id="main" tabindex="-1">'
    main = re.sub(r'<main\b[^>]*>', layout, main, count=1)

    def reshape(match):
        body = match[1].strip().replace('<h1', '<h1 class="article-title"', 1)
        if kind == "letter":
            intro, tools, content = body.partition('<div class="letter-tools" id="letter-tools"></div>')
            if not tools:
                raise ValueError("Missing letter controls")
            return (f'<article class="sample-article"><div class="sample-hero letter-hero">{intro}</div>'
                    f'<div class="letter-work">{tools}<div class="letter-content">{content}</div></div></article>')

        title, close, rest = body.partition("</h1>")
        if not close:
            raise ValueError("Missing reading page title")
        title += close
        rest = rest.lstrip()
        if rest.startswith('<p class="time-badge">'):
            timing, close, rest = rest.partition('</p>')
            title += timing + close
        rest = rest.replace('<div class="ck-search" data-prefix=""></div>', CLAIM_SEARCH)

        # Back links and Copy the instructions walk sibling blocks after the heading.
        # Keep the bare article tag on standalone pages for the fire search index.
        article = '<article class="sample-article">' if kind == 'guide' else '<article>'
        return (f'{article}<div class="sample-hero {kind}-hero">{title}</div>'
                f'<div class="copy-area guide-copy reading-body">{rest}</div></article>')

    return re.sub(r'<article>(.*?)</article>', reshape, main, count=1, flags=re.S)


def stylesheet(prefix, name):
    return f'<link rel="stylesheet" href="{prefix}{versioned("assets/" + name)}">'

def script(prefix,name, defer=True):
    return '<script '+('defer ' if defer else '')+'src="'+prefix+versioned('assets/'+name)+'"></script>'

def write_home(phases):
    s=(ROOT/'site/home.html').read_text()
    index=(ROOT/'assets/search-index.json').read_text().replace('</','<\\/')
    icons = icon_links()
    page = (s.replace('{{ROADMAP}}', home_roadmap(phases)).replace('{{SEARCH_INDEX}}', index)
             .replace('{{HEADER}}', header('index.html')).replace('{{ICON_LINKS}}', icons))
    page=re.sub(r'\{\{ART:([a-z]+)\}\}', lambda m: art_span(m[1],'','ck-art-path'), page)
    return stamp_images(page, 'index.html')

def style_page(page):
    if 'name="open-door-build"' in page:
        return page
    canonical=re.search(r'<link rel="canonical" href="https://theclaimkit\.com/([^"]*)"',page)
    if not canonical and '<main' in page and 'content="noindex' in page:
        path='404.html'
    elif canonical:
        path=canonical[1] or 'index.html'
    else:
        return page
    if path=='index.html':
        return page
    prefix='/' if path=='404.html' else '../'*path.count('/')
    if path == 'first-week.html':
        kind = 'first-week'
    elif path.startswith('templates/letters/') and 'id="letter-tools"' in page:
        kind = 'letter'
    elif '<aside class="side"' in page:
        kind = 'guide'
    else:
        kind = 'reading'
    page = re.sub(r'<link [^>]*(?:fonts\.googleapis\.com|assets/(?:site|a11y)\.css)[^>]*>\s*', '', page)
    if kind=="first-week":
        page=page.replace('property="og:image" content="https://theclaimkit.com/assets/home-sky-wide-dark.png?v=2"',
                          'property="og:image" content="https://theclaimkit.com/assets/first-week-sky-wide-dark.png?v=2"')
    page=page.replace('<html lang="en">',f'<html lang="en" data-page="{kind}" data-edition="open-door" data-text="normal" data-contrast="no">',1)
    page=re.sub(r'<link rel="(?:icon|apple-touch-icon)"[^>]*>\s*','',page)
    page=page.replace('"logo": "https://theclaimkit.com/assets/og-3.png"', '"logo": "https://theclaimkit.com/assets/press/claim-kit-logo.png"')
    main=re.search(r'<main\b.*?</main>',page,re.S)
    if not main:
        return page
    if kind=='first-week':
        transformed=week_main(main[0])
    else:
        transformed=article_main(main[0],kind)
        if path == 'mid-claim.html':
            transformed = transformed.replace('<div class="table">', '<div class="table situation-list">')
    page=page[:main.start()]+transformed+page[main.end():]
    # One small engraved drawing in the title box of the main pages. Decoration only: hidden from screen readers.
    if path in ART:
        name=ART[path]; w,h=ART_SIZE[name]
        page=re.sub(r'(<div class="sample-hero [a-z-]+hero">)', lambda m: m[1]+art_span(name,'../'*path.count('/'),'ck-art-hero'), page, count=1)
    old_chrome=re.search(r'<div class="a11y"\b.*?</header>',page,re.S) or re.search(r'<div class="a11y".*?</header>',page,re.S)
    if old_chrome:
        nav=re.search(r'<nav\b[^>]*>(.*?)</nav>',old_chrome[0],re.S)
        page=page[:old_chrome.start()]+header(path,nav[1] if nav else '')+page[old_chrome.end():]
    page=re.sub(r'<script src="[^"]*assets/a11y\.js(?:\?[^"]*)?"></script>', '',page)
    page=re.sub(r'<a class="skip" href="[^"]*#main">', '<a class="skip" href="#main">',page,count=1)
    page=page.replace('<body>', '<body class="'+('publication-page' if kind == 'first-week' else 'sample-page')+'">',1)
    page=re.sub(r'</main>\s*<footer><div class="wrap">','</main><footer class="site-foot"><div class="wrap foot-row">',page,count=1)
    head='<meta name="open-door-build" content="1"><meta name="color-scheme" content="dark light">'+script(prefix,'open-door-boot.js',False)+icon_links(prefix)
    head+='<link rel="preload" as="font" type="font/woff2" crossorigin href="'+prefix+'assets/fonts/LibreCaslonText-Regular.woff2">'
    head+=stylesheet(prefix,'open-door.css')
    if kind != 'first-week':
        head += stylesheet(prefix, 'article.css')
    if kind in ('reading', 'guide'):
        head += stylesheet(prefix, 'reading.css')
        head += stylesheet(prefix, 'publication.css')
        if path in ("roadmap.html", "who-do-i-need.html"):
            head += stylesheet(prefix, 'planning.css')
    head+=stylesheet(prefix,'open-door-controls.css')
    page=stamp_images(page.replace('</head>',head+'</head>',1), path)
    return page.replace('</body>','<div id="runtime-message" class="sr" role="status" aria-live="polite"></div>'+script(prefix,'open-door-reader.js')+script(prefix,'balance-headings.js')+('' if 'assets/search.js' in page else script(prefix,'search.js'))+'</body>',1)
