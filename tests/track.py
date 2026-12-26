"""Checks the GoatCounter counting: each action sends one event with a fixed name, and nothing a
visitor types, copies or arrives with (search words, query strings, referrer paths) ever leaves.
Run with the site served on localhost:8765. GoatCounter itself is stubbed: count.js is served from
a local copy and every request to the counter is captured instead of sent."""
import sys, time, urllib.parse
from playwright.sync_api import sync_playwright

B = "http://localhost:8765/"
COUNT_JS = open("/tmp/count.js").read()
FAIL = []
def check(name, ok, extra=""):
    print(("PASS " if ok else "FAIL ") + name + (("  " + extra) if extra and not ok else ""))
    if not ok: FAIL.append(name)

SECRETS = ["bank", "4471", "zzqqxx", "fbclid", "ABCSECRET", "secretsearch", "Jane", "policy"]

def run(width, height, mobile):
    hits = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = b.new_context(viewport={"width": width, "height": height}, is_mobile=mobile, has_touch=mobile,
                            permissions=["clipboard-read", "clipboard-write"])
        ctx.add_init_script("window.goatcounter={allow_local:true}; window.print=function(){window.__printed=(window.__printed||0)+1};")
        ctx.route("https://gc.zgo.at/count.js", lambda r: r.fulfill(status=200, content_type="application/javascript", body=COUNT_JS))
        def cap(route):
            hits.append(route.request.url); route.fulfill(status=200, content_type="image/gif", body=b"")
        ctx.route("https://claimkit.goatcounter.com/**", cap)
        ctx.route("https://**.uphelp.org/**", lambda r: r.fulfill(status=200, body="ok"))
        ctx.route("https://uphelp.org/**", lambda r: r.fulfill(status=200, body="ok"))
        pg = ctx.new_page()
        tag = "%dpx" % width

        def events(start=0):
            out = []
            for u in hits[start:]:
                q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(u).query))
                out.append(q)
            return out
        def evnames(start):
            return [e.get("p") for e in events(start) if e.get("e") == "true"]

        # 1. page view: query string and referrer trimmed
        n = len(hits)
        pg.goto(B + "guides/08-contents-inventory.html?fbclid=ABCSECRET&utm_source=facebook&q=bank+4471",
                referer="https://www.google.com/search?q=secretsearch")
        pg.wait_for_timeout(1500)
        pv = [e for e in events(n) if e.get("e") != "true"]
        check(tag + " one page view sent", len(pv) == 1, str(pv))
        if pv:
            v = pv[0]
            check(tag + " page view path is the canonical page", v.get("p") == "/guides/08-contents-inventory.html", v.get("p", ""))
            check(tag + " query string keeps only the campaign tag", v.get("q") == "?utm_source=facebook", v.get("q", ""))
            check(tag + " referrer is the site only", v.get("r") == "https://www.google.com/", v.get("r", ""))
        check(tag + " address bar no longer carries the stray parameters", "fbclid" not in pg.url and "4471" not in pg.url, pg.url)

        # 2. prompt copy: one event, even with a fast double click
        n = len(hits)
        pg.evaluate("document.querySelectorAll('details.read-more').forEach(d=>d.open=true)"); pg.click("article blockquote.prompt button.copy"); pg.click("article blockquote.prompt button.copy")
        pg.wait_for_timeout(600)
        check(tag + " prompt copy counted once", evnames(n) == ["ck-prompt-copy"], str(evnames(n)))
        ev = [e for e in events(n) if e.get("e") == "true"]
        if ev:
            check(tag + " event carries the page as referrer and a fixed title", ev[0].get("r") == "/guides/08-contents-inventory.html" and ev[0].get("t") == "Copied a prompt", str(ev[0]))
            check(tag + " event skips sessions so repeats count", ev[0].get("ns") == "true", str(ev[0]))
        pg.wait_for_timeout(1300)
        n = len(hits); pg.click("article blockquote.prompt button.copy"); pg.wait_for_timeout(600)
        check(tag + " a later second copy counts again", evnames(n) == ["ck-prompt-copy"], str(evnames(n)))

        # 3. download request
        n = len(hits)
        pg.evaluate("document.addEventListener('click',function(e){if(e.target.closest('a[href$=\".xlsx\"]'))e.preventDefault()},false)")
        pg.click('article a[href$="contents-inventory.xlsx"]'); pg.wait_for_timeout(600)
        check(tag + " spreadsheet download counted by its fixed name", evnames(n) == ["ck-download-contents-inventory"], str(evnames(n)))

        # 4. outside link
        n = len(hits)
        a = pg.locator('article a[href*="uphelp.org"]').first
        if a.count():
            pg.evaluate("document.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hostname.indexOf('uphelp')>=0)e.preventDefault()},false)")
            a.click(); pg.wait_for_timeout(600)
            check(tag + " outside resource link counted", evnames(n) == ["ck-out-resource"], str(evnames(n)))

        # 5. letter page: copy, copy with prompt, print
        pg.goto(B + "templates/letters/09-mortgage-release-plan.html"); pg.wait_for_timeout(800)
        n = len(hits)
        pg.click("text=Copy the letter"); pg.wait_for_timeout(1300)
        pg.click("text=Copy it with a prompt for my AI"); pg.wait_for_timeout(1300)
        pg.click("#letter-tools .letter-print"); pg.wait_for_timeout(600)
        check(tag + " letter copy, copy with prompt and print each counted once",
              evnames(n) == ["ck-template-copy", "ck-template-ai-copy", "ck-print"], str(evnames(n)))
        check(tag + " print still opens", pg.evaluate("window.__printed") == 1)

        # 6. search: typed slowly, counted once, words never sent
        pg.goto(B + "index.html"); pg.wait_for_timeout(1000)
        n = len(hits)
        pg.click(".ck-search input"); pg.keyboard.type("my bank has my check 4471", delay=60)
        pg.wait_for_timeout(2800)
        check(tag + " typing a search counts one search", evnames(n) == ["ck-search"], str(evnames(n)))
        n = len(hits); pg.wait_for_timeout(2500)
        check(tag + " no extra count while sitting still", evnames(n) == [], str(evnames(n)))
        n = len(hits)
        pg.fill(".ck-search input", ""); pg.click(".ck-search input"); pg.keyboard.type("zzqqxx", delay=40); pg.keyboard.press("Enter")
        pg.wait_for_timeout(2800)
        check(tag + " a search with no results is counted as both", evnames(n) == ["ck-search", "ck-search-zero-results"], str(evnames(n)))
        pg.fill(".ck-search input", ""); pg.click(".ck-search input"); pg.keyboard.type("my bank has my check", delay=30); pg.wait_for_timeout(2600)
        n = len(hits)
        pg.click(".ck-search-results a"); pg.wait_for_load_state(); pg.wait_for_timeout(1200)
        check(tag + " opening a result counts a selection", "ck-search-select" in evnames(n), str(evnames(n)))
        n = len(hits)
        pg.go_back(); pg.wait_for_timeout(3000)
        check(tag + " a search put back on return is not counted again", "ck-search" not in evnames(n), str(evnames(n)))

        # 7. roadmap tick
        pg.goto(B + "roadmap.html"); pg.wait_for_timeout(800)
        pg.evaluate("try{localStorage.removeItem('ck-done')}catch(e){}"); pg.reload(); pg.wait_for_timeout(800)
        n = len(hits)
        pg.locator(".tick").first.click(); pg.wait_for_timeout(600)
        pg.wait_for_timeout(700); pg.locator(".tick").first.click(); pg.wait_for_timeout(600)
        check(tag + " ticking a step counts, unticking doesn't", evnames(n) == ["ck-roadmap-step-done"], str(evnames(n)))

        # 8. questionnaire
        pg.goto(B + "who-do-i-need.html"); pg.wait_for_timeout(800)
        n = len(hits)
        pg.evaluate("document.querySelectorAll('form input[type=radio]').forEach(function(r,i,all){var g=document.querySelector('input[name=\"'+r.name+'\"]');if(g===r)r.checked=true;})")
        pg.click("form button[type=submit]"); pg.wait_for_timeout(800)
        names = evnames(n)
        check(tag + " questionnaire results counted", names == ["ck-questionnaire-results"], str(names))

        # privacy sweep over everything sent
        bad = [u for u in hits if any(s.lower() in urllib.parse.unquote(u).lower() for s in SECRETS)]
        check(tag + " no request carries typed words, IDs or search terms", not bad, "\n".join(bad[:3]))
        keys = set()
        for e in events(0): keys |= set(e)
        check(tag + " requests only carry GoatCounter's standard fields", keys <= {"p", "r", "t", "e", "s", "b", "q", "ns", "rnd"}, str(keys))
        b.close()

    # 9. GoatCounter blocked: site still works
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = b.new_context(viewport={"width": width, "height": height}, permissions=["clipboard-read", "clipboard-write"])
        ctx.route("https://gc.zgo.at/**", lambda r: r.abort())
        pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(B + "guides/08-contents-inventory.html"); pg.wait_for_timeout(800)
        pg.evaluate("document.querySelectorAll('details.read-more').forEach(d=>d.open=true)"); pg.click("article blockquote.prompt button.copy"); pg.wait_for_timeout(3000)
        check(tag + " with GoatCounter blocked, copy still works and nothing errors",
              pg.locator("article blockquote.prompt button.copy").first.inner_text() in ("Copied", "Copy") and not errs, str(errs))
        b.close()

run(1280, 900, False)
run(390, 844, True)
print("ALL PASS" if not FAIL else "SOME FAILED: %d" % len(FAIL))
sys.exit(1 if FAIL else 0)
