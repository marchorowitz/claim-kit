(function(){
  var root=document.getElementById('quiz'); if(!root) return;
  var Q=[
    ["what","What happened?",[["fire","Wildfire or house fire"],["flood","Flood (water from outside)"],["wind","Hurricane, tornado or wind"],["quake","Earthquake"],["pipe","Water inside (burst pipe, leak, sprinklers)"],["other","Something else"]]],
    ["home","How is the home?",[["gone","Destroyed"],["damaged","Damaged but standing"],["fine","Looks fine, but the disaster was close"]]],
    ["wet","Is anything wet right now, or was it in the last few days?",[["y","Yes"],["n","No"]]],
    ["smoke","Was there smoke, ash or soot in or around the home?",[["y","Yes"],["n","No"],["u","Not sure"]]],
    ["old","Was the home built before 1980?",[["y","Yes"],["n","No"],["u","Not sure"]]],
    ["health","Does anyone at home have a higher health risk: young kids, pregnancy, older adults, asthma or other conditions?",[["y","Yes"],["n","No"]]],
    ["own","Do you own or rent?",[["mort","Own, with a mortgage"],["own","Own, no mortgage"],["rent","Rent"]]],
    ["stage","Where are things with the insurer?",[["none","Haven't filed yet"],["wait","Filed, waiting"],["low","Got an estimate or offer that looks low"],["stall","Denied, or no real answer for 30+ days"],["sign","Asked to sign a release, or a deadline is close"]]],
    ["me","How are you holding up?",[["ok","Managing"],["over","Overwhelmed. I can't run this myself"]]]
  ];
  function el(t,txt,c){var e=document.createElement(t);if(txt)e.textContent=txt;if(c)e.className=c;return e;}
  var form=el('form');
  Q.forEach(function(q,i){
    var fs=el('fieldset'); fs.appendChild(el('legend',(i+1)+'. '+q[1]));
    q[2].forEach(function(o){var l=el('label');var r=document.createElement('input');r.type='radio';r.name=q[0];r.value=o[0];l.appendChild(r);l.appendChild(el('span',o[1]));fs.appendChild(l);});
    form.appendChild(fs);
  });
  var btn=el('button','Show my team'); btn.type='submit'; form.appendChild(btn);
  var reset=el('button','Start over','quiz-reset'); reset.type='button'; form.appendChild(reset);
  var msg=el('p',null,'note'); msg.hidden=true; msg.setAttribute('role','status'); msg.setAttribute('aria-live','polite');
  var res=el('div',null,'result'); res.setAttribute('aria-live','polite'); res.tabIndex=-1;
  root.appendChild(form); root.appendChild(msg); root.appendChild(res);
  var G='guides/build-your-team.html', KEY='ck-quiz', shown=false;
  function save(){try{var a={};Q.forEach(function(q){var c=form.querySelector('input[name="'+q[0]+'"]:checked');if(c)a[q[0]]=c.value;});sessionStorage.setItem(KEY,JSON.stringify(a));}catch(e){}}
  try{var old=JSON.parse(sessionStorage.getItem(KEY)||'{}');Q.forEach(function(q){if(old[q[0]]){var r=form.querySelector('input[name="'+q[0]+'"][value="'+old[q[0]]+'"]');if(r)r.checked=true;}});}catch(e){}
  function clearResults(){res.textContent='';shown=false;}
  form.addEventListener('change',function(){
    save();
    if(shown){clearResults();msg.hidden=false;msg.textContent='You changed an answer, so the old list is gone. Press "Show my team" for the new one.';}
    else if(!msg.hidden){msg.hidden=true;msg.textContent='';} /* any earlier notice (unanswered questions, answers cleared) no longer describes the form */
  });
  reset.addEventListener('click',function(){
    form.reset();clearResults();try{sessionStorage.removeItem(KEY);}catch(e){}
    msg.hidden=false;msg.textContent='Cleared. Your answers are gone from this browser.';
    var f=form.querySelector('input');if(f)f.focus();
  });
  function ckT(n){try{if(window.ckTrack)window.ckTrack(n)}catch(e){}}
  function copyBtn(label,getText,cls,ev){
    var wrap=el('div'); var cb=el('button',label,cls||'copy-all'); cb.type='button';
    var ta=document.createElement('textarea'); ta.readOnly=true; ta.rows=8; ta.hidden=true; ta.className='quiz-copy'; ta.setAttribute('aria-label','Text to copy');
    cb.addEventListener('click',function(){
      var txt=getText();
      function fallback(){ckT('ck-copy-failed');ta.value=txt; ta.hidden=false; ta.focus(); ta.select(); cb.textContent='Select the text below and copy it';}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){if(ev)ckT(ev);cb.textContent='Copied'; setTimeout(function(){cb.textContent=label;},2400);},fallback);}
      else fallback();
    });
    wrap.appendChild(cb); wrap.appendChild(ta); return wrap;
  }
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var a={},missing=[];
    Q.forEach(function(q,i){var c=form.querySelector('input[name="'+q[0]+'"]:checked');if(c)a[q[0]]=c.value;else missing.push(i+1);});
    if(missing.length){clearResults();msg.hidden=false;msg.textContent='Please answer question'+(missing.length>1?'s ':' ')+missing.join(', ')+'.';return;}
    msg.hidden=true;
    var out=[];
    function add(now,when,who,why,href,linkText,x){out.push({now:now,when:when,who:who,why:why,href:href,linkText:linkText,x:x||{}});}
    var smoke=a.smoke!=='n'||a.what==='fire', water=a.wet==='y'||a.what==='flood'||a.what==='pipe';
    var standing=a.home!=='gone', old=a.old!=='n', rent=a.own==='rent', flood=a.what==='flood';
    var CALL="I'm reporting damage at [address] on [date]. Here's what I know so far. What's my claim number? What can you pay for now? What do you need from me next, and by when? Please email me the details.";
    if(a.stage==='sign') add(true,'Today','A policyholder attorney',"Don't sign a release or let a deadline pass without advice. Many give a free first call.",G+'#attorney','What to ask an attorney',
      {ready:'The release or letter, your policy if you have it, and your claim number.',say:"I have an insurance claim from [the disaster]. I've been asked to sign a release, or my deadline to sue may be close. Is someone available today to review this before [date and time]? If not, who can help today?",time:'A 15-minute call. If they can\'t help today, ask who can.'});
    if(a.stage==='none'){
      if(rent) add(true,'Today','Your renters insurer, if you have a policy',"Report the claim and write down the claim number. Ask what the policy covers for this kind of damage before you spend money."+(flood?" Most renters policies don't cover flood from outside, so ask whether you have separate flood coverage for your belongings.":""),'first-week.html','The first week',
        {ready:'Your policy number if you have it, the address and the date it happened.',say:CALL,time:'About 30 minutes, some of it on hold.'});
      else add(true,'Today','Your insurer',"Report the claim and write down the claim number. Ask what they'll pay for now."+(flood?" Flood from outside is usually covered only by a separate flood policy, not a standard homeowners policy. If you have flood insurance, report the claim there too.":""),'first-week.html','The first week',
        {ready:'Your policy number if you have it, the address and the date it happened.',say:CALL,time:'About 30 minutes, some of it on hold.'});
    }
    if(rent){
      var urgent=a.wet==='y'||a.home!=='fine';
      add(urgent,urgent?'Today':'This week','Your landlord or property manager, in writing',"Tell them what's damaged"+(a.wet==='y'?" and that it's wet":"")+". Repairs to the building, including drying it out, are the landlord's to arrange and pay for. Ask who is authorizing the work, and don't sign for building work yourself. Ask about rent, your lease and your deposit too.",'guides/if-you-rent.html','If you rent',
        {ready:'Photos of the damage and your lease.',say:"Our unit at [address] was damaged by [what happened] on [date]. "+(a.wet==='y'?"[If it's still wet, say so.] ":"")+"Please tell me in writing what you're doing about the building, who is doing the work and when, and what happens with rent while we can't live there.",time:'10 minutes to write.'});
      if(a.wet==='y'&&standing) add(true,'Today','Your own belongings',"If it's safe, photograph your things where they are, then move what you can out of the water. Keep damaged items until an insurer tells you in writing that you can throw them out.",'guides/08-contents-inventory.html','The contents inventory',
        {ready:'Your phone.',time:'An hour or two.'});
    }
    if(a.wet==='y'&&standing&&!rent) add(true,'Today','A water mitigation company','Mold starts within days. Drying is usually covered as emergency work, but check with your insurer and keep the receipts. Ask for the daily drying logs.',G+'#questions-by-disaster','What to ask',
      {ready:'Your claim number if you have one, and photos taken before they start.',say:"We have water damage at [address]. Can you come today to dry it out? Please photograph everything before you start, keep daily drying logs, and don't tear anything out beyond what's needed to stop the damage.",time:'A few calls.'});
    if(standing&&(smoke||water||old)){
      if(rent) add(false,'Before you move back in','Your landlord, about testing','Ask in writing what was tested, by whom, and for the results, before cleaning starts if you can.'+(smoke?' Smoke and ash can carry lead, asbestos and other metals you can\'t see.':'')+(water?' Water means mold risk.':'')+' For your own belongings, ask your renters insurer whether it covers testing or cleaning.','guides/if-you-rent.html','If you rent');
      else {
        var why='Have the home tested before anything is cleaned or torn out.'+(smoke?' Smoke and ash can carry lead, asbestos and other metals you can\'t see.':'')+(water?' Water means mold risk.':'')+(old?' Older homes often have lead paint and asbestos that damage or repairs can disturb.':'')+(a.home==='fine'?' A home that looks fine can still test dirty.':'')+' Ask the insurer in writing to pay before you hire. Their hygienist works for them, so get your own. An industrial hygienist (IH) can do the first round of testing. For a cleanup plan or a dispute, you\'ll want a certified one (CIH), who can write the protocol.';
        add(a.home!=='fine','Before any cleaning','Your own independent industrial hygienist (IH or CIH)',why,G+'#cih','What to ask a hygienist',
          {ready:'Your address, what happened, and how old the home is.',time:'Several calls over a week or two.'});
      }
    }
    if(a.health==='y'&&(smoke||water)) add(false,'This week','Your doctor','Tell them about the exposure. For young children, ask about a blood lead test.',null,null);
    if(a.own==='mort') add(false,'Before the first check arrives',"Your mortgage company's loss department",'Insurance checks for the house are usually made out to you and the lender. Ask for their steps in writing. Ask about pausing payments too.','guides/money-help-and-relief.html#your-mortgage','Mortgage help');
    if(!rent&&(a.what==='quake'||a.what==='wind'||flood)&&a.home==='damaged') add(false,'Before repairs start','A structural engineer','Get what the '+(a.what==='quake'?'earthquake':a.what==='wind'?'wind':'water')+' did to the structure documented before repairs hide it.',G+'#whos-who-and-when-to-call-them',"Who's who");
    if(standing&&(smoke||water||old)&&!rent) add(false,'After testing','A remediation or cleaning company','Hire once there is a written cleanup plan. The company that cleans never does its own clearance test.',G+'#remediation','What to ask');
    if(!rent&&a.home!=='fine') add(a.stage==='low',a.stage==='low'?'Now':"When the insurer's estimate arrives",'A contractor, for your own estimate',"A line-by-line estimate from someone who would do the job, with code upgrades listed separately.",G+'#contractor','What to ask a contractor');
    if((a.me==='over'&&!rent)||a.stage==='low'||a.home==='gone') add(false,a.me==='over'?'This month':'Worth a conversation','A public adjuster','A licensed adjuster who works for you, for a share of the payout. Interview three, check the license and the fee cap in your state, and never sign on the spot.',G+'#public-adjuster','What to ask a public adjuster');
    if(a.stage==='stall') add(false,'This week','A policyholder attorney','A denial or a long silence is worth one conversation. Start a warning-signs log first so you can show the pattern.','guides/warning-signs.html','Warning signs');
    add(false,'In the first few months','A tax professional','Disaster losses, relief deadlines and what counts as income. One hour can save real money.','guides/money-help-and-relief.html#income-taxes','Tax relief');
    /* Order: what to do now, then anything due this week, then the rest in the order above. A later task never sits in front of an earlier one. */
    var rank=function(o){return o.now?0:(o.when==='This week'?1:2);};
    out.forEach(function(o,i){o.i=i;}); out.sort(function(x,y){return rank(x)-rank(y)||x.i-y.i;});
    var notes=[];
    if(flood&&rent) notes.push("Renting, with flood from outside: most renters policies don't cover it. A separate flood policy can cover your belongings, but standard flood insurance (NFIP) doesn't pay for a hotel or other living costs. Check whether your area qualifies for FEMA help at disasterassistance.gov. Don't count on being paid back for a hotel until someone confirms it in writing.");
    else if(rent) notes.push("Renting: a renters policy usually covers your belongings and your extra living costs, up to its limits and only for the causes it covers. Check yours before you spend. The building is the landlord's claim.");
    if(flood) notes.push('Flood is usually a separate policy with its own short deadline for a sworn proof of loss. If you have flood insurance, find that date first.');
    if(a.what==='quake') notes.push('Earthquake is usually a separate policy with its own deductible.');
    if(a.what==='other') notes.push("Coverage depends on what caused the damage. Ask the insurer to tell you in writing which cause it's treating this as.");
    if(a.home==='fine'&&a.what==='fire') notes.push('If a wildfire burned nearby, especially upwind of you, test even if the house looks and smells fine.');
    function item(o){
      var li=el('li',null,o.now?'now':''); li.appendChild(el('span',o.when,'when')); li.appendChild(el('strong',o.who));
      var p=el('p',o.why+' '); if(o.href){var l=el('a',o.linkText+'.'); l.href=o.href; p.appendChild(l);} li.appendChild(p); return li;
    }
    function line(o,i){return (i+1)+'. '+o.when+': '+o.who+'. '+o.why;}
    res.textContent='';
    /* damage that is still happening comes first, then everything else due today, then the rest */
    function emerg(o){return /water mitigation|landlord or property manager/i.test(o.who)&&o.now&&a.wet==='y';}
    out=out.filter(emerg).concat(out.filter(function(o){return o.now&&!emerg(o);})).concat(out.filter(function(o){return !o.now;}));
    var over=a.me==='over', first=out[0], rest=out.slice(1);
    var nowRest=rest.filter(function(o){return o.now;}), later=rest.filter(function(o){return !o.now;});
    var moreNow=nowRest.length;
    if(a.stage==='sign') notes.unshift('A deadline may be close. Contact a qualified policyholder attorney today. If anyone is in danger or damage is still happening, deal with that first, and hand the other calls to someone helping you if you can.');
    res.appendChild(el('h2',over?(moreNow?'Start here today':'Start with one thing'):'Your team, in order'));
    notes.forEach(function(n){res.appendChild(el('p',n,'note'));});
    var ol=el('ol');
    if(over){
      var li=item(first);
      if(first.x.ready){var p1=el('p');p1.appendChild(el('strong','Have ready: '));p1.appendChild(document.createTextNode(first.x.ready));li.appendChild(p1);}
      if(first.x.say){var p2=el('p');p2.appendChild(el('strong','What to say: '));p2.appendChild(document.createTextNode('"'+first.x.say+'"'));li.appendChild(p2);}
      if(first.x.time){var p3=el('p');p3.appendChild(el('strong','How long: '));p3.appendChild(document.createTextNode(first.x.time));li.appendChild(p3);}
      ol.appendChild(li); nowRest.forEach(function(o){ol.appendChild(item(o));}); res.appendChild(ol);
      res.appendChild(el('p',moreNow?"Start with the first one. The other"+(moreNow>1?'s':'')+" above also need"+(moreNow>1?'':'s')+" attention today.":"That's the one thing. Do it, then come back."));
      var more=el('button','Show me the rest of my plan','copy-all'); more.type='button'; more.setAttribute('aria-expanded','false'); if(!later.length) more.hidden=true;
      var ol2=el('ol'); ol2.hidden=true; ol2.setAttribute('start',String(2+moreNow)); later.forEach(function(o){ol2.appendChild(item(o));});
      more.addEventListener('click',function(){ol2.hidden=false; more.hidden=true; more.setAttribute('aria-expanded','true'); var f=ol2.querySelector('li'); if(f){f.tabIndex=-1; f.focus();}});
      var pm=el('p'); pm.appendChild(more); res.appendChild(pm); res.appendChild(ol2);
      res.appendChild(el('h2','Hand this to someone helping you'));
      res.appendChild(el('p','If a friend or family member has offered to help, send them this.'));
      res.appendChild(copyBtn('Copy a short note for my helper',function(){
        var t=["I'm dealing with an insurance claim and I'm overwhelmed. Could you help me with the first thing on my list?","",first.when+': '+first.who+'. '+first.why];
        if(first.x.ready)t.push('Have ready: '+first.x.ready);
        if(first.x.say)t.push('What to say: "'+first.x.say+'"');
        if(nowRest.length){t.push('','Also needed today. If you can make these calls while I make mine, please do:');nowRest.forEach(function(o,i){t.push((i+2)+'. '+o.who+(o.x&&o.x.say?'. What to say: "'+o.x.say+'"':''));});}
        if(later.length){t.push('','Later:');later.forEach(function(o,i){t.push((i+2+nowRest.length)+'. '+o.when+': '+o.who);});}
        t.push('','The full guide is free at https://theclaimkit.com/first-week.html');
        return t.join('\n');
      },null,'ck-questionnaire-helper-copy'));
    } else {
      out.forEach(function(o){ol.appendChild(item(o));}); res.appendChild(ol);
    }
    res.appendChild(el('p',a.stage==='sign'?'Make the attorney call today, but don\'t wait on a call back to stop damage that is still happening. The people further down the list can come after.':'Finding good people takes several weeks of calls. Ask neighbors who are a few months ahead of you, interview at least two for each role, and check every license yourself.'));
    if(!over){var p=el('p'); var d=el('a','Do this next: read the four rules before you hire (5 min)','do-next'); d.href=G+'#four-rules-before-you-hire-anyone'; p.appendChild(d); res.appendChild(p);}
    var S='https://theclaimkit.com/';
    var lines=["Before you answer, read and follow the Claim Kit instructions at "+S+"SYSTEM_PROMPT.md and this guide: "+S+"guides/build-your-team.md (the whole kit in one file: "+S+"claim-kit-all.txt). If you can't open links, tell me and I'll upload that file.","",
      'I took the Claim Kit "Who do I need right now?" questionnaire. Here are my answers and the list it gave me.',"","My answers:"];
    Q.forEach(function(q){var lab='';q[2].forEach(function(o){if(o[0]===a[q[0]])lab=o[1];});lines.push('- '+q[1]+' '+lab);});
    if(notes.length){lines.push("","Notes it gave me:");notes.forEach(function(n){lines.push('- '+n);});}
    lines.push("","My team, in order:");
    out.forEach(function(o,i){lines.push(line(o,i));});
    lines.push("","Help me with this one step at a time."+(over?" I'm overwhelmed, so give me one small step at a time and keep it short.":"")+" Ask me for my state and city first. Then start with the first item on the list: tell me what they do, what license or certification to check and where to check it in my state, where people usually find one, and what to ask when I talk to them. Don't make up names of companies or people. Don't assume anything is covered: tell me what to confirm in my policy or with the insurer. If you search the web for candidates, show me where each one came from and remind me to check the license myself. This is general guidance, not legal advice.");
    var txt=lines.join('\n');
    res.appendChild(el('h2','Take this to your AI'));
    res.appendChild(el('p','Optional. This copies your answers and your list as a message for your own AI, so it can help you find and talk to each person. Your answers stay in this browser until you paste them somewhere.'));
    res.appendChild(copyBtn('Copy my results for my AI',function(){return txt;},null,'ck-questionnaire-ai-copy'));
    shown=true; ckT('ck-questionnaire-results');
    res.focus(); res.scrollIntoView({block:'start'});
  });
})();
