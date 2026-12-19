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
  var msg=el('p',null,'note'); msg.hidden=true; msg.setAttribute('role','alert');
  var res=el('div',null,'result'); res.setAttribute('aria-live','polite'); res.tabIndex=-1;
  root.appendChild(form); root.appendChild(msg); root.appendChild(res);
  var G='guides/build-your-team.html';
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var a={},missing=[];
    Q.forEach(function(q,i){var c=form.querySelector('input[name="'+q[0]+'"]:checked');if(c)a[q[0]]=c.value;else missing.push(i+1);});
    if(missing.length){msg.hidden=false;msg.textContent='Please answer question'+(missing.length>1?'s ':' ')+missing.join(', ')+'.';return;}
    msg.hidden=true;
    var out=[];
    function add(now,when,who,why,href,linkText){out.push({now:now,when:when,who:who,why:why,href:href,linkText:linkText});}
    var smoke=a.smoke!=='n'||a.what==='fire', water=a.wet==='y'||a.what==='flood'||a.what==='pipe';
    var standing=a.home!=='gone', old=a.old!=='n';
    if(a.stage==='sign') add(true,'Today','A policyholder attorney',"Don't sign a release or let a deadline pass without advice. Many give a free first call.",G+'#attorney','What to ask an attorney');
    if(a.stage==='none') add(true,'Today','Your insurer',"Report the claim and write down the claim number. Ask what they'll pay for now.",'first-week.html','The first week');
    if(a.wet==='y'&&standing) add(true,'Today','A water mitigation company','Mold starts within days. Drying is usually covered as emergency work. Keep the receipts and ask for the daily drying logs.',G+'#questions-by-disaster','What to ask');
    if(standing&&(smoke||water||old)){
      var why='Have the home tested before anything is cleaned or torn out.'+(smoke?' Smoke and ash can carry lead, asbestos and other metals you can\'t see.':'')+(water?' Water means mold risk.':'')+(old?' Older homes often have lead paint and asbestos that damage or repairs can disturb.':'')+(a.home==='fine'?' A home that looks fine can still test dirty.':'')+' Ask the insurer in writing to pay before you hire. Their hygienist works for them, so get your own.';
      add(a.home!=='fine','Before any cleaning','Your own independent industrial hygienist (CIH)',why,G+'#cih','What to ask a hygienist');
    }
    if(a.health==='y'&&(smoke||water)) add(false,'This week','Your doctor','Tell them about the exposure. For young children, ask about a blood lead test.',null,null);
    if(a.own==='mort') add(false,'Before the first check arrives',"Your mortgage company's loss department",'Insurance checks for the house are usually made out to you and the lender. Ask for their steps in writing. Ask about pausing payments too.','guides/money-help-and-relief.html#your-mortgage','Mortgage help');
    if(a.own==='rent') add(false,'This week','Your landlord, in writing',"Ask about rent, your lease and your deposit. Your renters policy covers your things and your living costs. The building is the landlord's claim.",'guides/if-you-rent.html','If you rent');
    if(a.own!=='rent'&&(a.what==='quake'||a.what==='wind'||a.what==='flood')&&a.home==='damaged') add(false,'Before repairs start','A structural engineer','Get what the '+(a.what==='quake'?'earthquake':a.what==='wind'?'wind':'water')+' did to the structure documented before repairs hide it.',G+'#whos-who-and-when-to-call-them',"Who's who");
    if(standing&&(smoke||water||old)&&a.own!=='rent') add(false,'After testing','A remediation or cleaning company','Hire once there is a written cleanup plan. The company that cleans never does its own clearance test.',G+'#remediation','What to ask');
    if(a.own!=='rent'&&a.home!=='fine') add(a.stage==='low',a.stage==='low'?'Now':"When the insurer's estimate arrives",'A contractor, for your own estimate',"A line-by-line estimate from someone who would do the job, with code upgrades listed separately.",G+'#contractor','What to ask a contractor');
    if(a.me==='over'||a.stage==='low'||a.home==='gone') add(false,a.me==='over'?'This month':'Worth a conversation','A public adjuster','A licensed adjuster who works for you, for a share of the payout. Interview three, check the license and the fee cap in your state, and never sign on the spot.',G+'#public-adjuster','What to ask a public adjuster');
    if(a.stage==='stall') add(true,'This week','A policyholder attorney','A denial or a long silence is worth one conversation. Start a warning-signs log first so you can show the pattern.','guides/warning-signs.html','Warning signs');
    add(false,'In the first few months','A tax professional','Disaster losses, relief deadlines and what counts as income. One hour can save real money.','guides/money-help-and-relief.html#income-taxes','Tax relief');
    res.textContent='';
    res.appendChild(el('h2','Your team, in order'));
    var notes=[];
    if(a.what==='flood') notes.push('Flood is usually a separate policy with its own short deadline for a sworn proof of loss. Find that date first.');
    if(a.what==='quake') notes.push('Earthquake is usually a separate policy with its own deductible.');
    if(a.home==='fine'&&a.what==='fire') notes.push('If a wildfire burned nearby, especially upwind of you, test even if the house looks and smells fine.');
    notes.forEach(function(n){res.appendChild(el('p',n,'note'));});
    var ol=el('ol');
    out.sort(function(x,y){return (y.now?1:0)-(x.now?1:0);});
    out.forEach(function(o){
      var li=el('li',null,o.now?'now':''); li.appendChild(el('span',o.when,'when')); li.appendChild(el('strong',o.who));
      var p=el('p',o.why+' '); if(o.href){var l=el('a',o.linkText+'.'); l.href=o.href; p.appendChild(l);} li.appendChild(p); ol.appendChild(li);
    });
    res.appendChild(ol);
    res.appendChild(el('p','Finding good people takes several weeks of calls. Ask neighbors who are a few months ahead of you, interview at least two for each role, and check every license yourself.'));
    var p=el('p'); var d=el('a','Do this next: read the four rules before you hire (5 min)','do-next'); d.href=G+'#four-rules-before-you-hire-anyone'; p.appendChild(d); res.appendChild(p);
    var S='https://theclaimkit.com/';
    var lines=["Before you answer, read and follow the Claim Kit instructions at "+S+"SYSTEM_PROMPT.md and this guide: "+S+"guides/build-your-team.md (the whole kit in one file: "+S+"claim-kit-all.txt). If you can't open links, tell me and I'll upload that file.","",
      'I took the Claim Kit "Who do I need right now?" questionnaire. Here are my answers and the list it gave me.',"","My answers:"];
    Q.forEach(function(q){var lab='';q[2].forEach(function(o){if(o[0]===a[q[0]])lab=o[1];});lines.push('- '+q[1]+' '+lab);});
    lines.push("","My team, in order:");
    out.forEach(function(o,i){lines.push((i+1)+'. '+o.when+': '+o.who+'. '+o.why);});
    lines.push("","Help me with this one step at a time. Ask me for my state and city first. Then start with the first person on the list: tell me what they do, what license or certification to check and where to check it in my state, where people usually find one, and what to ask when I interview them. Don't make up names of companies or people. If you search the web for candidates, show me where each one came from and remind me to check the license myself. This is general guidance, not legal advice.");
    var txt=lines.join('\n');
    res.appendChild(el('h2','Take this to your AI'));
    res.appendChild(el('p','This copies your answers and your list as a message for your own AI, so it can help you find and interview each person. Your answers stay on this page until you paste them somewhere.'));
    var cp=el('p'); var cb=el('button','Copy my results for my AI','copy-all'); cb.type='button';
    var ta=document.createElement('textarea'); ta.readOnly=true; ta.rows=10; ta.hidden=true; ta.className='quiz-copy'; ta.setAttribute('aria-label','Your results, to copy');
    cb.addEventListener('click',function(){
      function fallback(){ta.value=txt; ta.hidden=false; ta.focus(); ta.select(); cb.textContent='Select the text below and copy it';}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){cb.textContent='Copied. Paste it into your AI'; setTimeout(function(){cb.textContent='Copy my results for my AI';},2400);},fallback);}
      else fallback();
    });
    cp.appendChild(cb); res.appendChild(cp); res.appendChild(ta);
    res.focus(); res.scrollIntoView({block:'start'});
  });
})();
