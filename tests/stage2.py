"""Stage 2 checks. Run with a local server on 8765."""
from playwright.sync_api import sync_playwright
B='http://localhost:8765/'; ok=True
def check(n,c):
    global ok; ok=ok and bool(c); print(('PASS ' if c else 'FAIL ')+n)
Q={"My adjuster won't call me back":"warning-signs","My bank has my check":"when-the-bank-holds","My rent coverage is ending":"about-to-run-out","My living costs are being cut off":"about-to-run-out","They said it's wear and tear":"wear-and-tear","My hygienist disagrees with theirs":"two-reports","EUO":"#euo","I got a reservation of rights letter":"reservation-of-rights","I'm exhausted":"pace-yourself","I don't know what they have paid":"money-map","I rent":"if-you-rent","My home was cleaned six months ago and nobody tested it":"10-smoke"}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':390,'height':900}); ctx.grant_permissions(['clipboard-read','clipboard-write'],origin='http://localhost:8765')
    pg=ctx.new_page(); errs=[]; reqs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('request',lambda r:reqs.append(r.url))
    pg.goto(B+'mid-claim.html'); pg.focus('.ck-search input'); pg.wait_for_timeout(500)
    for q,want in Q.items():
        r=pg.evaluate('q=>window.__ckSearch(q)',q); check('search: '+q, r and want in r[0])
    pg.fill('.ck-search input','my private claim number 12345 bank check'); pg.wait_for_timeout(500)
    check('search query never leaves the page', not any('12345' in u or 'private' in u for u in reqs))
    pg.fill('.ck-search input','zzzz qqqq'); pg.wait_for_timeout(500)
    check('no-results help shown', 'Nothing matched' in pg.inner_text('.ck-search'))
    pg.goto(B+'first-week.html'); pg.wait_for_timeout(300)
    check('first-week folds detail', pg.evaluate("document.querySelectorAll('.week-body details.more').length")>=8)
    check('first-week lead actions visible', pg.is_visible('text=Get safe.') and pg.is_visible('text=Stop the damage from getting worse'))
    pg.click('.all-detail'); check('show all works', pg.evaluate("document.querySelectorAll('.week-body details.more:not([open])').length")==0)
    pg.goto(B+'today.html'); pg.wait_for_timeout(300); pg.click('.say .say-copy'); pg.wait_for_timeout(200)
    check('today script copies', pg.evaluate('navigator.clipboard.readText()').startswith("I'm reporting damage"))
    pg.goto(B+'set-up-your-ai.html'); check('AI one-minute prompt present', pg.is_visible('#in-a-hurry-one-line') and pg.is_visible('#one-task'))
    check('no console errors', not errs)
    b.close()
print('ALL PASS' if ok else 'SOME FAILED')
