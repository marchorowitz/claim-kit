"""Back-link checks: every hop returns to the page it came from."""
import sys
from playwright.sync_api import sync_playwright
B="http://localhost:8765/"; ok=True
def check(n,c):
    global ok; print(("PASS " if c else "FAIL ")+n); ok=ok and c
def name(pg): return pg.url.split('?')[0].split('#')[0].replace(B,'') or 'index'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":390,"height":844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    # 1. every link on each hub: follow it, press the back link, land on the hub
    for hub in ("eaton.html","palisades.html","standing-home.html","mid-claim.html","two-year-checkup.html"):
        pg.goto(B+hub); pg.wait_for_timeout(200)
        hrefs=pg.eval_on_selector_all('article a[href]:not(.ck-back a)','e=>[...new Set(e.map(a=>a.getAttribute("href")))].filter(h=>!/^(https?:|mailto:|#)/.test(h)&&/\\.html/.test(h))')
        bad=[]
        for h in hrefs:
            pg.goto(B+hub); pg.wait_for_timeout(60)
            pg.evaluate("h=>{[...document.querySelectorAll('article a[href]:not(.ck-back a)')].find(a=>a.getAttribute('href')===h).click()}",h); pg.wait_for_load_state(); pg.wait_for_timeout(120)
            if name(pg)==hub: continue
            ends=pg.locator('.ck-back.bottom a, .ck-back.section a')
            if ends.count()<1: bad.append((h,'no link')); continue
            ends.last.click(); pg.wait_for_load_state(); pg.wait_for_timeout(120)
            if name(pg)!=hub: bad.append((h,name(pg)))
        check(f"{hub}: all {len(hrefs)} links come back to it", not bad)
        if bad: print("   ",bad[:5])
    # 2. three levels deep and back up, one step at a time
    pg.goto(B+"index.html"); pg.wait_for_timeout(150)
    pg.click('.fire-buttons a[href="eaton.html"]'); pg.wait_for_load_state(); pg.wait_for_timeout(150)
    pg.click('article a[href="guides/money-help-and-relief.html#when-the-bank-holds-your-insurance-money"]'); pg.wait_for_load_state(); pg.wait_for_timeout(150)
    check("guide from Eaton says back to the Eaton Fire page", pg.locator('.ck-back.top a').inner_text()=="← Back to the Eaton Fire page")
    check("next guide is demoted when you came from a situation page", pg.locator('.pager a.next span').text_content()=="Next guide in the series")
    pg.click('article a[href*="09-mortgage-release-plan"]'); pg.wait_for_load_state(); pg.wait_for_timeout(150)
    check("letter says back to the guide", "Money help and relief" in pg.locator('.ck-back.top a').inner_text())
    pg.click('.ck-back.top a'); pg.wait_for_load_state(); pg.wait_for_timeout(150); check("back 1 -> guide", name(pg)=="guides/money-help-and-relief.html")
    pg.click('.ck-back.top a'); pg.wait_for_load_state(); pg.wait_for_timeout(150); check("back 2 -> eaton", name(pg)=="eaton.html")
    pg.click('.ck-back.top a'); pg.wait_for_load_state(); pg.wait_for_timeout(150); check("back 3 -> home", name(pg) in ("index","index.html",""))
    # 3. browser Back button, then a new click: the link points at the page you were really on
    pg.goto(B+"eaton.html"); pg.wait_for_timeout(150)
    pg.click('article a[href*="09-mortgage-release-plan"]'); pg.wait_for_load_state(); pg.wait_for_timeout(150)
    pg.go_back(); pg.wait_for_timeout(300)
    pg.click('article a[href="standing-home.html"]'); pg.wait_for_load_state(); pg.wait_for_timeout(150)
    check("after browser Back, link names the page you were on", pg.locator('.ck-back.top a').inner_text()=="← Back to the Eaton Fire page")
    # 4. returns to your place on the page, not the top
    pg.goto(B+"eaton.html"); pg.wait_for_timeout(150)
    pg.locator('article a[href*="09-mortgage-release-plan"]').scroll_into_view_if_needed(); y0=pg.evaluate("scrollY")
    pg.click('article a[href*="09-mortgage-release-plan"]'); pg.wait_for_load_state(); pg.wait_for_timeout(150)
    pg.click('.ck-back.top a'); pg.wait_for_timeout(500); y1=pg.evaluate("scrollY")
    check(f"back returns to your place on the page ({y0} -> {y1})", name(pg)=="eaton.html" and y0>500 and abs(y1-y0)<200)
    # 4b. the reviewer's two cases: jump around inside the page first, then press Back
    pg.goto(B+"index.html"); pg.wait_for_timeout(150)
    pg.click('.fire-buttons a[href="eaton.html"]'); pg.wait_for_load_state(); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('details.jump').open=true"); pg.click('details.jump a[href="#whats-urgent-right-now"]'); pg.wait_for_timeout(200)
    pg.click('.ck-back.top a'); pg.wait_for_timeout(500); check("Home -> Eaton -> On this page -> Back lands on home", name(pg) in ("index","index.html",""))
    pg.click('.fire-buttons a[href="eaton.html"]'); pg.wait_for_load_state(); pg.wait_for_timeout(200)
    pg.click('article a[href="guides/10-smoke-water-and-mold.html#two-reports"]'); pg.wait_for_load_state(); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('details.jump').open=true"); pg.click('details.jump a[href="#water-and-mold"]'); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('details.jump').open=true"); pg.click('details.jump a[href="#smoke-ash-and-toxins"]'); pg.wait_for_timeout(200)
    check("after two in-page jumps the link still names Eaton", pg.locator('.ck-back.top a').inner_text()=="← Back to the Eaton Fire page")
    pg.click('.ck-back.top a'); pg.wait_for_timeout(500); check("Eaton -> guide -> two jumps -> Back lands on Eaton", name(pg)=="eaton.html")
    # jump, browser Back (undo the jump), then the link: still one step to the page before
    pg.click('article a[href="guides/10-smoke-water-and-mold.html#two-reports"]'); pg.wait_for_load_state(); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('details.jump').open=true"); pg.click('details.jump a[href="#water-and-mold"]'); pg.wait_for_timeout(200)
    pg.go_back(); pg.wait_for_timeout(300)
    pg.click('.ck-back.top a'); pg.wait_for_timeout(500); check("jump, browser Back, then the link lands on Eaton", name(pg)=="eaton.html")
    # keyboard
    pg.click('article a[href="standing-home.html"]'); pg.wait_for_load_state(); pg.wait_for_timeout(200)
    pg.focus('.ck-back.top a'); pg.keyboard.press('Enter'); pg.wait_for_timeout(500); check("keyboard Enter on the back link works", name(pg)=="eaton.html")
    # fresh tab: nothing behind it, so the link is a normal link
    with pg.context.expect_page() as np_:
        pg.evaluate("window.open('standing-home.html','_blank')")
    n2=np_.value; n2.wait_for_load_state(); n2.wait_for_timeout(300)
    if n2.locator('.ck-back.top a').count():
        n2.click('.ck-back.top a'); n2.wait_for_timeout(500); check("fresh tab: back link still reaches Eaton", name(n2)=="eaton.html")
    else: check("fresh tab: no back link shown (nothing to go back to)", True)
    n2.close()
    # 4c. search comes back when you return to the page
    pg.goto(B+"index.html"); pg.wait_for_timeout(300)
    pg.fill('.ck-search input','my bank has my check'); pg.wait_for_timeout(500)
    pg.click('.ck-search-results a'); pg.wait_for_load_state(); pg.wait_for_timeout(300)
    pg.click('.ck-back.top a'); pg.wait_for_timeout(700)
    check("search text and results are back after returning", pg.input_value('.ck-search input')=='my bank has my check' and pg.locator('.ck-search-results a').count()>0)
    check("the search is not in the address bar", 'bank' not in pg.url)
    # Enter moves focus to the first result only after results exist; no automatic navigation
    pg.fill('.ck-search input',''); pg.fill('.ck-search input','they denied my claim'); pg.keyboard.press('Enter'); pg.wait_for_timeout(500)
    check("Enter focuses the first result and stays on the page", name(pg) in ("index","index.html","") and pg.evaluate("document.activeElement&&document.activeElement.closest('.ck-search-results')!==null"))
    # 5. arriving cold shows no back link; following the series keeps "Do this next"
    p2=b.new_page(); p2.goto(B+"guides/06-ale.html"); p2.wait_for_timeout(150)
    check("cold landing has no back link", p2.locator('.ck-back').count()==0)
    check("cold landing keeps Do this next", p2.locator('.pager a.next span').text_content()=="Do this next")
    p2.click('.pager a.next'); p2.wait_for_load_state(); p2.wait_for_timeout(150)
    check("following the series keeps Do this next", p2.locator('.pager a.next span').text_content()=="Do this next")
    check("no console errors", not errs); b.close()
print("ALL PASS" if ok else "SOME FAILED"); sys.exit(0 if ok else 1)
