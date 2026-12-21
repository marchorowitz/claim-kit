"""The reviewer's urgent scenario: wildfire, standing, wet, smoke, older home, health risk, mortgage, asked to sign, overwhelmed."""
import sys
from playwright.sync_api import sync_playwright
B="http://localhost:8765/"; ok=True
def check(n,c):
    global ok; print(("PASS " if c else "FAIL ")+n); ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); ctx=b.new_context(viewport={"width":390,"height":844}); ctx.grant_permissions(["clipboard-read","clipboard-write"],origin="http://localhost:8765"); pg=ctx.new_page()
    pg.goto(B+"who-do-i-need.html"); pg.wait_for_timeout(300)
    for k,v in dict(what="fire",home="damaged",wet="y",smoke="y",old="y",health="y",own="mort",stage="sign",me="over").items(): pg.check(f'input[name="{k}"][value="{v}"]')
    pg.click('text=Show my team'); pg.wait_for_timeout(300)
    t=pg.inner_text('.result')
    vis=pg.eval_on_selector_all('.result ol:not([hidden]) li strong','e=>e.map(x=>x.textContent)')
    print("   visible, in order:",vis)
    check("water help is first", vis and 'water mitigation' in vis[0].lower())
    check("attorney is visible and due today", any('attorney' in v.lower() for v in vis))
    check("no urgent item is hidden", pg.eval_on_selector_all('.result ol[hidden] li.now','e=>e.length')==0)
    check("top note: attorney today, danger and ongoing damage first", 'attorney today' in t and 'damage is still happening' in t)
    check("no 'this week' callback wording", 'first call this week' not in t and 'can wait until that call' not in t)
    check("no multiweek advice", 'several weeks of calls' not in t)
    pg.click('text=Copy a short note for my helper'); pg.wait_for_timeout(200); note=pg.evaluate("navigator.clipboard.readText()")
    check("helper note asks for parallel calls", 'while I make mine' in note)
    check("helper note: water before attorney", note.lower().index('water mitigation')<note.lower().index('attorney'))
    check("helper note has no 'After that' sequencing of urgent work", 'After that:' not in note)
    btns=pg.locator('button:has-text("Copy my results")'); 
    if btns.count():
        btns.first.click(); pg.wait_for_timeout(200); ai=pg.evaluate("navigator.clipboard.readText()")
        team=ai[ai.index('My team, in order:'):].lower()
        check("AI copy lists water help before the attorney", team.index('water mitigation')<team.index('attorney'))
        check("AI copy has no 'this week' callback", 'first call this week' not in ai)
    b.close()
print("ALL PASS" if ok else "SOME FAILED"); sys.exit(0 if ok else 1)
