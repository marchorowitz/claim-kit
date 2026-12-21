"""Regression tests for stage 1. Run: python3 -m http.server 8765 & python3 tests/stage1.py"""
from playwright.sync_api import sync_playwright
B='http://localhost:8765/'
A=dict(what='flood',home='damaged',wet='y',smoke='n',old='n',health='n',own='rent',stage='none',me='ok')
Bn=dict(what='fire',home='damaged',wet='n',smoke='y',old='y',health='y',own='mort',stage='sign',me='over')
ok=True
def check(name,cond):
    global ok; ok=ok and bool(cond); print(('PASS ' if cond else 'FAIL ')+name)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':390,'height':840}); ctx.grant_permissions(['clipboard-read','clipboard-write'],origin='http://localhost:8765')
    pg=ctx.new_page(); errs=[]; reqs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('request',lambda r:reqs.append(r.url))
    pg.goto(B+'who-do-i-need.html'); pg.wait_for_timeout(300)
    def fill(d):
        for k,v in d.items(): pg.check(f'input[name="{k}"][value="{v}"]')
    fill(A); pg.click('text=Show my team'); pg.wait_for_timeout(200)
    t=pg.inner_text('.result')
    check('A landlord today', 'landlord or property manager' in t and t.index('landlord or property manager')<t.index('tax professional'))
    first3=pg.eval_on_selector_all('.result li.now strong','e=>e.map(x=>x.textContent)')
    check('A landlord is a now item', any('landlord' in x for x in first3))
    check('A no promise of living costs', 'covers your things and your living costs' not in t and "doesn't pay for a hotel" in t)
    check('A no drying company for renter', 'water mitigation company' not in t)
    check('A no structural engineer/contractor', 'structural engineer' not in t and 'A contractor' not in t)
    pg.screenshot(path='/tmp/s1_A.png',full_page=False)
    # B: change answers -> stale results vanish immediately
    pg.check('input[name="what"][value="fire"]'); pg.wait_for_timeout(100)
    check('B stale results cleared on first change', pg.inner_text('.result').strip()=='' )
    check('B status message shown', 'old list is gone' in pg.inner_text('#quiz'))
    fill(Bn); pg.click('text=Show my team'); pg.wait_for_timeout(200)
    t=pg.inner_text('.result')
    check('B attorney first', pg.eval_on_selector('.result li strong','e=>e.textContent')=='A policyholder attorney')
    vis=pg.eval_on_selector_all('.result ol:not([hidden]) li','e=>e.map(x=>x.className)')
    check('B every visible item is urgent, more than one', len(vis)>1 and all(v=='now' for v in vis))
    check('B no urgent item is hidden', pg.eval_on_selector_all('.result ol[hidden] li.now','e=>e.length')==0)
    check('B says the others need attention today', 'attention today' in t)
    check('B urgent deadline note', 'Contact a qualified policyholder attorney today' in t)
    check('B no multiweek advice', 'several weeks of calls' not in t)
    check('B no flood text', 'flood' not in t.lower())
    pg.evaluate("document.querySelector('.result').scrollIntoView()"); pg.screenshot(path='/tmp/s1_B.png')
    pg.click('text=Show me the rest of my plan'); pg.wait_for_timeout(100)
    check('B rest revealed', pg.eval_on_selector_all('.result ol:not([hidden]) li','e=>e.length')>4)
    # C: change one answer
    pg.check('input[name="stage"][value="wait"]'); pg.wait_for_timeout(100)
    check('C cleared', pg.inner_text('.result').strip()=='')
    pg.click('text=Show my team'); pg.wait_for_timeout(200)
    t=pg.inner_text('.result')
    check('C no attorney urgency', 'policyholder attorney' not in t)
    pg.click('text=Copy my results for my AI'); pg.wait_for_timeout(200)
    clip=pg.evaluate('navigator.clipboard.readText()')
    check('C copied matches current answers', 'Filed, waiting' in clip and 'release' not in clip.split('My team')[1])
    # persistence + start over
    pg.reload(); pg.wait_for_timeout(300)
    check('answers restored after reload, no results shown', pg.is_checked('input[name="stage"][value="wait"]') and pg.inner_text('.result').strip()=='')
    pg.click('button.quiz-reset'); 
    check('start over clears', not pg.is_checked('input[name="stage"][value="wait"]') and pg.evaluate("sessionStorage.getItem('ck-quiz')") is None)
    check('quiz: no horizontal overflow at 390', pg.evaluate('document.documentElement.scrollWidth')<=390)
    # letters
    for n in ['01-request-certified-policy','04-ale-submission-cover','08-testing-and-clearance-request','09-mortgage-release-plan','11-ale-extension-request']:
        pg.goto(B+'templates/letters/'+n+'.html'); pg.wait_for_timeout(300)
        pg.click('text=Copy the letter'); pg.wait_for_timeout(200)
        c=pg.evaluate('navigator.clipboard.readText()')
        check(n+' copy: letter only', (c.startswith('Subject:') or c.startswith('To:')) and 'Before you send' not in c and 'Did this' not in c and 'Tips' not in c and len(c)>200)
        check(n+' no overflow 390', pg.evaluate('document.documentElement.scrollWidth')<=390)
        if n.startswith('09'): check('09 header on separate lines', 'Re: ' in c and '\nProperty:' in c); open('/tmp/l09.txt','w').write(c)
        if n.startswith('08'): check('08 has suspected-exposure option', "don't yet know whether smoke or ash entered" in c); pg.screenshot(path='/tmp/s1_L8.png')
        if n.startswith('04'): open('/tmp/l04.txt','w').write(c)
    # J/links
    pg.goto(B+'mid-claim.html')
    hrefs=pg.eval_on_selector_all('article a','e=>e.map(x=>x.getAttribute("href"))')
    check('D ALE deep link', 'guides/06-ale.html#if-your-living-costs-are-about-to-run-out' in hrefs)
    check('EUO link split', 'guides/warning-signs.html#euo' in hrefs and 'guides/warning-signs.html#reservation-of-rights' in hrefs)
    pg.goto(B+'guides/state-notes/california.html#january-7-2027'); pg.wait_for_timeout(300)
    check('CA notice present', pg.is_visible('#january-7-2027')); pg.screenshot(path='/tmp/s1_CA.png')
    pg.goto(B+'index.html'); check('home stats', '243 of 354' in pg.content() and '235 of 345' in pg.content())
    ext=[u for u in reqs if not u.startswith(B)]
    print('external requests:',sorted(set(u.split('/')[2] for u in ext)))
    check('K no answers sent anywhere', not any(('flood' in u or 'rent' in u.split('?')[-1]) and not u.startswith(B) for u in ext))
    check('no console errors', not errs); print(errs[:3])
    b.close()
print('ALL PASS' if ok else 'SOME FAILED')
