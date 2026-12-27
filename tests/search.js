// First-result checks for the site search. Runs the real search code against the real index, outside a browser.
// Usage: node tests/search.js   (from the repo root, after python3 build.py)
const fs=require('fs'); const src=fs.readFileSync('assets/search.js','utf8');
const idx=JSON.parse(fs.readFileSync('assets/search-index.json','utf8'));
const fakeBox={getAttribute:()=>"",appendChild(){},addEventListener(){}};
global.document={querySelectorAll:()=>[fakeBox],createElement:()=>({setAttribute(){},appendChild(){},addEventListener(){},style:{},classList:{add(){},remove(){}}}),getElementById:()=>null};
global.fetch=()=>Promise.resolve({json:()=>Promise.resolve(idx)});
global.sessionStorage={getItem:()=>null,setItem(){},removeItem(){}}; global.location={pathname:'/'}; global.window=global; global.addEventListener=()=>{};
eval(src.replace("function search(q){","global.__load=load; global.__search=search; function search(q){"));
const A='guides/10-smoke-water-and-mold.html#already-cleaned', D='denied.html';
const CASES=[ // [query, expected first result, optional: must also appear in the top three]
 ["my house burned down","first-week.html"],["Our Home Burned To The Ground","first-week.html"],["palisades house burned down","first-week.html","palisades.html"],
 ["can I go back inside","guides/08-contents-inventory.html#getting-the-photos-when-the-house-isnt-safe"],["is it safe to go inside","guides/08-contents-inventory.html#getting-the-photos-when-the-house-isnt-safe"],
 ["the insurance company denied my claim",D],["they denied my claim",D],["denied",D],["my claim was DENIED",D],
 ["they offered me a settlement","guides/11-when-to-get-help.html#release"],["settlement offer","guides/11-when-to-get-help.html#release"],
 ["i was just evacuated","today.html"],["eaton fire we were evacuated","today.html","eaton.html"],
 ["i have nowhere to sleep tonight","today.html","guides/06-ale.html"],["where can we sleep","today.html"],
 ["there is water coming in","today.html#2-is-damage-still-happening"],["roof is leaking","today.html#2-is-damage-still-happening"],
 ["the house flooded","guides/10-smoke-water-and-mold.html#water-and-mold","guides/04-understand-your-policy.html#flood"],["flooding in the basement","guides/10-smoke-water-and-mold.html#water-and-mold"],
 ["still smells",A],["it still smells after cleaning",A],["failed clearance",A],["they cleaned already",A],
 ["my bank is holding my insurance check","guides/money-help-and-relief.html#when-the-bank-holds-your-insurance-money"],["my bank has my check","guides/money-help-and-relief.html#when-the-bank-holds-your-insurance-money"],
 ["my rent money runs out tomorrow","guides/06-ale.html#if-your-living-costs-are-about-to-run-out"],["my deadline is tomorrow","guides/11-when-to-get-help.html#deadline-to-sue"],
 ["the house is not safe","today.html#1-are-you-somewhere-safe"],
 ["Eaton Fire","eaton.html"],["Eaton Fire mortgage company","eaton.html","guides/money-help-and-relief.html#when-the-bank-holds-your-insurance-money"],
 ["Palisades ALE ending","palisades.html","guides/06-ale.html#if-your-living-costs-are-about-to-run-out"],["Altadena smoke testing","eaton.html","guides/10-smoke-water-and-mold.html"],
 ["my house survived","standing-home.html"],["house didn't burn","standing-home.html"],["smoke damage","standing-home.html"],["is it safe to move back","standing-home.html"],
 ["still displaced","guides/06-ale.html"],["hurricane","guides/state-notes/florida.html#hurricane-deductible"],["I rent","guides/if-you-rent.html"],
 ["my adjuster won't call me back","guides/warning-signs.html"],["new adjuster","guides/09-working-with-your-adjuster.html#expect-your-adjuster-to-change"],
 ["EUO","guides/warning-signs.html#euo"],["two-year deadline","two-year-checkup.html"],["january 7","guides/state-notes/california.html#january-7-2027"],
 ["my hygienist disagrees with theirs","guides/10-smoke-water-and-mold.html#two-reports"],["tolling","guides/11-when-to-get-help.html#deadline-to-sue","words.html#term-tolling-agreement"],["tolling agreement","guides/11-when-to-get-help.html#deadline-to-sue"],["statute of limitations","guides/11-when-to-get-help.html#deadline-to-sue"],
 ["lost my receipts","guides/07-money-and-budget.html#go-digital-in-the-first-week"],
 // plain-language searches that share no words with the page that answers them
 ["I'm overwhelmed and don't know where to start","today.html"],["i am overwhelmed","guides/07-money-and-budget.html#pace-yourself","first-week.html#look-after-yourselves"],["what do i do","today.html"],["help","today.html"],["i dont know what to do","today.html"],
 ["i give up","guides/07-money-and-budget.html#pace-yourself","first-week.html#look-after-yourselves"],["i'm so tired of this","guides/07-money-and-budget.html#pace-yourself"],["I'm exhausted","guides/07-money-and-budget.html#pace-yourself"],
 ["my neighbor got more money than me","guides/check-the-estimate.html"],["they lowballed me","guides/check-the-estimate.html"],
 ["I can't afford rent anymore","guides/06-ale.html#if-your-living-costs-are-about-to-run-out"],["i'm a renter","guides/if-you-rent.html"],
 ["i lost everything","first-week.html"],["my dog","today.html#1-are-you-somewhere-safe"],["pet boarding","guides/06-ale.html"],
 ["nonrenewal","guides/01-shopping-for-insurance.html#if-you-cant-find-coverage"],["my contractor ripped me off","guides/build-your-team.html#contractor"],
 ["mi casa se quem\u00f3","read-in-your-language.html"],["\u6211\u7684\u623f\u5b50\u70e7\u4e86","read-in-your-language.html"],["do you have this in spanish","read-in-your-language.html"],
 // and these must not be hijacked by the new phrases
 ["what do i do if my claim is denied",D],["my insurer underpaid my claim",D],["they paid too little",D],["how do i appeal",D],["what should i do about smoke damage","standing-home.html"],["my rent money runs out tomorrow","guides/06-ale.html#if-your-living-costs-are-about-to-run-out"],
 // happening right now goes to the safety step; the past, named fires and policy questions do not
 ["my kitchen is on fire right now","today.html#1-are-you-somewhere-safe"],["there is a gas leak","today.html#1-are-you-somewhere-safe"],["I smell gas","today.html#1-are-you-somewhere-safe"],
 ["the Eaton fire","eaton.html"],["my house was on fire in January","eaton.html"],["my kitchen caught fire last year","eaton.html"],["there was a gas leak last year","two-year-checkup.html"],
 ["does my policy cover a gas leak","guides/04-understand-your-policy.html#flood"],
 ["first week","first-week.html"],["what should I do in the first week","first-week.html"],["I can't go home","today.html","guides/06-ale.html"],["we can't live there","today.html","guides/06-ale.html"],
 ["my bank has my check","guides/money-help-and-relief.html#when-the-bank-holds-your-insurance-money"],["I need a hotel tonight","today.html"],["I am renting","guides/if-you-rent.html"],
 // insuring or claiming for art and collections; look-alike searches are left alone
 ["do i need separate insurance for my art","guides/02-insurance-checkup.html#the-checkup"],["insurance for my watch collection","guides/02-insurance-checkup.html#the-checkup"],["baseball cards insurance","guides/02-insurance-checkup.html#the-checkup"],["do i need a rider for my guitars","guides/02-insurance-checkup.html#the-checkup"],
 ["is my art covered","guides/08-contents-inventory.html#things-that-survived-art-rare-books-instruments-heirlooms"],["my paintings have smoke damage","guides/08-contents-inventory.html#things-that-survived-art-rare-books-instruments-heirlooms"],
 ["credit card statements","guides/07-money-and-budget.html#go-digital-in-the-first-week"],["documents to collect","checklists/documents-to-collect.html"],["shopping for insurance","guides/01-shopping-for-insurance.html"],["collect the depreciation","guides/04-understand-your-policy.html#depreciation"],
 // Added after the December 27 review: present danger beside a claim, no insurance, page names, short searches.
 ["I have a claim and I smell gas", "today.html#1-are-you-somewhere-safe"],["We had a fire and now I smell gas", "today.html#1-are-you-somewhere-safe"],["My house is on fire right now how do I start a claim", "today.html#1-are-you-somewhere-safe"],["there's a fire in my kitchen", "today.html#1-are-you-somewhere-safe"],["We cannot go home", "today.html", "guides/06-ale.html"],["I don't have insurance", "guides/money-help-and-relief.html", "guides/02-insurance-checkup.html"],["uninsured", "guides/money-help-and-relief.html"],["I don't have insurance yet, how do I get it", "guides/02-insurance-checkup.html", "guides/01-shopping-for-insurance.html"],["I need to get insurance before fire season", "guides/01-shopping-for-insurance.html", "guides/02-insurance-checkup.html"],["About", "about.html"],["Tools", "tools.html"],["Guides", "guides/index.html"],["letters", "templates/letters/index.html"],["checklists", "checklists/index.html"],["Who do I need", "who-do-i-need.html"],["AI", "set-up-your-ai.html"],["IH", "guides/build-your-team.html#cih"],["火灾", "read-in-your-language.html"],
 // "I'm", "we're", "I've" are small words: they must not change the answer.
 ["i'm having a problem with my adjuster","guides/09-working-with-your-adjuster.html#expect-your-adjuster-to-change"],["having a problem with my adjuster","guides/09-working-with-your-adjuster.html#expect-your-adjuster-to-change"],["we're having a problem with our adjuster","guides/09-working-with-your-adjuster.html#expect-your-adjuster-to-change"],["I've got a problem with my adjuster","guides/09-working-with-your-adjuster.html#expect-your-adjuster-to-change"],
];
const STOPPED=new Set((src.match(/var STOP=\{\};'([^']+)'/)||['',''])[1].split(' '));
const NOT=[["they have not denied anything yet",D],["My house was on fire last year","today.html#1-are-you-somewhere-safe"],["Does my policy cover fire?","today.html#1-are-you-somewhere-safe"],["does my policy cover a gas leak","today.html#1-are-you-somewhere-safe"],["we had a gas leak last year","today.html#1-are-you-somewhere-safe"],["I have a claim for a fire in my kitchen","today.html#1-are-you-somewhere-safe"],["my claim was denied after my kitchen caught on fire","today.html#1-are-you-somewhere-safe"]]; // a negated phrase must not trigger the urgent answer
global.__load('').then(()=>{ let bad=0;
  for(const [q,first,also] of CASES){ const r=global.__search(q).map(e=>e.u); const ok=r[0]===first&&(!also||r.slice(0,3).includes(also)); if(!ok){bad++;console.log('FAIL',q,'->',r.slice(0,3).join(' | '));} }
  for(const [q,u] of NOT){ const r=global.__search(q).map(e=>e.u); if(r[0]===u){bad++;console.log('FAIL (negation)',q);} }
  // Every glossary term must bring up its own entry or a page about it, and every word on the site must find something.
  let words=0; const all=new Set();
  idx.forEach(e=>{ if(e.g){ const r=global.__search(e.t); if(!r.length){bad++;console.log('FAIL (glossary term finds nothing)',e.t);} } (e.b||'').split(' ').forEach(x=>{const w=x.split('~')[0]; if(w.length>3&&!/n't$/.test(w)&&!/^(i|we|you|they|he|she|it|that|there|here|what|who|how|where)'(m|re|ve|ll|d|s)$/.test(w)) all.add(w); /* "I'm", "we're" and the like are small words on purpose */}); });
  all.forEach(w=>{ words++; if(!global.__search(w).length&&!STOPPED.has(w)){bad++;console.log('FAIL (word on the site finds nothing)',w);} });
  console.log('checked '+idx.filter(e=>e.g).length+' glossary terms and '+words+' words');
  console.log(bad?('SOME FAILED: '+bad):('ALL PASS: '+(CASES.length+NOT.length)+' searches')); process.exit(bad?1:0); });
