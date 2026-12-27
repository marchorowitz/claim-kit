/* Claim Kit search. Runs in your browser. What you type is never sent anywhere. */
(function(){
  var boxes=document.querySelectorAll('.ck-search, .ck-top-search'); if(!boxes.length) return;
  var STOP={};'a an the my our your i we you me is are was were am be been it its this that of to in on at for with and or but if so do does did have has had not no they them their he she his her what how when where why which who can could should would will just get got about from into out up as by than then there here very really too also still more any some all'.split(' ').forEach(function(w){STOP[w]=1;});
  var GROUPS=['bank mortgage lender servicer','check payment paid pay money funds','housing hotel living ale temporary airbnb','smell smoke odor soot ash smoky','hygienist cih testing test tested','euo examination oath','ror reservation rights','exhausted tired worn overwhelmed burnout stressed stress crushing','respond responding quiet silent ghosting ignoring callback answer return','cleaned cleaning clean','afford gap underinsured short','time extension extend longer','denied denial deny refuse refused rejected','estimate scope xactimate','contractor builder','changed change new different switched another','belongings contents stuff things inventory','lawyer attorney legal','sue lawsuit suit deadline','wet water flood leak mold','rebuild rebuilding repair repairs','tenant renter rent renting landlord','anniversary checkup'];
  var SYN={};GROUPS.forEach(function(g){var w=g.split(' ').map(stem);w.forEach(function(x){SYN[x]=(SYN[x]||[]).concat(w);});});
  function stem(w){w=w.replace(/'s$/,'');if(w.length>5&&/ing$/.test(w))w=w.slice(0,-3);else if(w.length>4&&/ed$/.test(w))w=w.slice(0,-2);else if(w.length>3&&/s$/.test(w)&&!/ss$/.test(w))w=w.slice(0,-1);return w;}
  var GENERIC={};'claim claims house home insurance insurer back thing things need help'.split(' ').forEach(function(w){GENERIC[w]=1;});
  function toks(s){return (s||'').toLowerCase().replace(/[’']/g,"'").replace(/\b(i|we|you|they|he|she|it|that|there|here|what|who|how|where)'(m|re|ve|ll|d|s)\b/g,' ').replace(/won't/g,'not').replace(/can't/g,'not').replace(/n't/g,' not').replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(function(w){return w&&!STOP[w];}).map(stem);}
  var IDX=null,loading=null;
  function load(prefix){
    if(IDX) return Promise.resolve(IDX);
    var embedded=document.getElementById('ck-search-data');
    if(!loading) loading=(embedded ? Promise.resolve().then(function(){return JSON.parse(embedded.textContent);}) :
      fetch(prefix+'assets/search-index.json').then(function(r){return r.json();})).then(function(d){
      d.forEach(function(e){var m={};toks(e.t).forEach(function(w){m[w]=Math.max(m[w]||0,4);});toks(e.k).forEach(function(w){m[w]=Math.max(m[w]||0,3);});if(!e.g)toks(e.p).forEach(function(w){m[w]=Math.max(m[w]||0,1);});toks(e.h).forEach(function(w){m[w]=Math.max(m[w]||0,3);});e.m=m;});
      IDX=d;return d;});
    loading.catch(function(){loading=null;}); /* a failed load is forgotten, so the next search tries again */
    return loading;
  }
  /* The words on the page itself. Used only for words that no title, heading or keyword has, so it fills gaps without reshuffling good answers. */
  function body(e){ if(!e.bm){e.bm={};(e.b||'').split(' ').forEach(function(x){var p=x.split('~'),w=stem(p[0]);if(w)e.bm[w]=(e.bm[w]||0)+(+p[1]||1);});} return e.bm; }
  function search(q){
    var qt=toks(q); if(!qt.length){ if(!/\S/.test(q||'')) return []; qt=['\u0000']; } /* only small words, or another alphabet: nothing to score, but a whole-sentence match below can still answer */
    var strong=qt.filter(function(w){return !GENERIC[w];}); if(strong.length) qt=strong;
    /* a named fire or town picks its page (below); score the rest of the sentence on its own words */
    var named={}; IDX.forEach(function(e){ if(e.n&&qt.some(function(w){return e.n.indexOf(w)>=0;})) e.n.forEach(function(w){named[w]=1;}); });
    var qfull=qt; if(Object.keys(named).length){ named.fire=1; var rest=qt.filter(function(w){return !named[w];}); if(rest.length) qt=rest; }
    var gap={}; qt.forEach(function(w){ if(!IDX.some(function(e){return !e.g&&(e.m[w]||(SYN[w]&&SYN[w].some(function(x){return e.m[x];})));})) gap[w]=1; });
    var res=[];
    IDX.forEach(function(e){
      var s=0,hit=0;
      qt.forEach(function(w){
        var best=e.m[w]||0;
        if(!best&&SYN[w]) SYN[w].forEach(function(x){if(e.m[x])best=Math.max(best,e.m[x]*0.8);});
        if(!best&&w.length>=4) for(var k in e.m){if(k.indexOf(w)===0||(k.length>=4&&w.indexOf(k)===0)){best=Math.max(best,e.m[k]*0.6);}}
        if(gap[w]&&e.b){var c=body(e)[w]; if(c) best=Math.max(best,1+0.25*Math.min(c,6));}
        if(best){s+=best;hit++;}
      });
      if(!hit) return;
      s=s*(hit/qt.length)*(e.s?1.5:1)*(e.g?0.75:1);
      res.push([s,e]);
    });
    res.sort(function(a,b){return b[0]-a[0];});
    var seen={},out=[];
    res.forEach(function(r){if(out.length<6&&!seen[r[1].u]&&r[0]>=res[0][0]*0.45){seen[r[1].u]=1;out.push(r[1]);}});
    /* few matches: add sections whose own text uses every word */
    if(out.length<4){
      var more=[]; IDX.forEach(function(e){ if(!e.b||seen[e.u]) return; var n=0; if(qt.every(function(w){var c=(body(e)[w]||0)+(e.m[w]?2:0); n+=c; return c;})) more.push([n,e]); });
      more.sort(function(a,b){return b[0]-a[0];}); more.slice(0,4-out.length).forEach(function(r){seen[r[1].u]=1;out.push(r[1]);});
    }
    /* a disaster's own page always comes first when the search names it */
    IDX.forEach(function(e){if(e.n&&qfull.some(function(w){return e.n.indexOf(w)>=0;})){out=out.filter(function(o){return o.u!==e.u;});out.unshift(e);out=out.slice(0,6);}});
    /* urgent phrases: what the whole sentence means outranks word matches and a named fire */
    var raw=(q||'').toLowerCase().replace(/[\u2019']/g,"'").replace(/\bcan ?not\b/g,"can't"), pins=[];
    /* "they have not denied it" is not a denial: drop the few words after a "not" before matching, except for safety phrases */
    var soft=raw.replace(/\b(not|never|hasn't|haven't|didn't|isn't|wasn't|aren't)\b(\s+\w+){1,3}/g,' ');
    IDX.forEach(function(e){ if(e.x) e.x.forEach(function(x){ try{ if(new RegExp(x.r).test(x.k?raw:soft)) pins.push([x.p,e]); }catch(err){} }); });
    if(pins.length){
      pins.sort(function(a,b){return a[0]-b[0];});
      var front=[],got={};
      pins.forEach(function(p){ if(!got[p[1].u]){got[p[1].u]=1;front.push(p[1]);} });
      out=front.concat(out.filter(function(o){return !got[o.u];})).slice(0,6);
    }
    return out;
  }
  boxes.forEach(function(box,n){
    var prefix=box.getAttribute('data-prefix')||'';
    var inp, status, list;
    if (box.getAttribute('data-rendered') === 'true') {
      inp=box.querySelector('input[type="search"]');
      status=box.querySelector('[role="status"]');
      list=box.querySelector('ul');
    } else {
      var top=(box.getAttribute('data-top')==='1'); var id=top?'ck-top-q':'ck-q'+n; /* the box in the top bar, on every page */
      var lab=document.createElement('label'); lab.htmlFor=id; lab.textContent=box.getAttribute('data-label')||"What's happening with your claim?";
      inp=document.createElement('input'); inp.type='search'; inp.id=id; inp.autocomplete='off'; inp.placeholder=top?'Search':'For example: my bank has my check'; inp.setAttribute('aria-describedby',id+'-h');
      var hint=document.createElement('p'); hint.id=id+'-h'; hint.className='ck-search-hint'; hint.textContent='Type it in your own words. What you type stays on this device.';
      status=document.createElement('p'); status.className='ck-search-status'; status.setAttribute('role','status'); status.setAttribute('aria-live','polite');
      list=document.createElement('ul'); list.className='ck-search-results';
      box.appendChild(lab); box.appendChild(inp); box.appendChild(hint); box.appendChild(status); box.appendChild(list);
    }
    var isTop=box.getAttribute('data-top')==='1';
    var t=null, seq=0, KEY=((box.getAttribute('data-top')==='1')?'ck-top-q:':'ck-q:')+location.pathname;
    /* Counting: one event when the person stops typing for 2 seconds or presses Enter, and only if the
       results changed. The words typed are never sent; only "searched" or "found nothing". */
    var st=null, lastSig='', quiet=false;
    function settle(n, now){
      clearTimeout(st); if(quiet) return;
      var fire=function(){ var sig=n+':'+inp.value.trim().length+':'+list.textContent.length; if(sig===lastSig) return; lastSig=sig;
        try{ if(window.ckTrack){ window.ckTrack('ck-search'); if(!n) window.ckTrack('ck-search-zero-results'); } }catch(e){} };
      if(now) fire(); else st=setTimeout(fire,2000);
    }
    function run(focusFirst){
      var q=inp.value.trim(), my=++seq; list.textContent='';
      try{ if(q&&!isTop) sessionStorage.setItem(KEY,q); else sessionStorage.removeItem(KEY); }catch(e){}
      if(!q){status.textContent='';return;}
      /* one plain letter is too little to go on; two letters (AI, IH) or any character from another alphabet is a search */
      if(q.length<2&&!/[^\x00-\x7f]/.test(q)){status.textContent='Keep typing.';return;}
      load(prefix).then(function(){
        if(my!==seq) return; /* a newer search has started */
        var r=search(q); list.textContent=''; settle(r.length, focusFirst);
        if(!r.length&&q.length<3&&!focusFirst){status.textContent='Keep typing.';return;}
        if(!r.length){status.textContent='';var li=document.createElement('li');li.className='none';li.appendChild(document.createTextNode('Nothing matched that. Try fewer words, look through '));var a=document.createElement('a');a.href=prefix+'mid-claim.html#urgent-deal-with-these-today';a.textContent='the full list of situations';a.addEventListener('click',function(){inp.value='';list.textContent='';status.textContent='';try{sessionStorage.removeItem(KEY);}catch(e){}});li.appendChild(a);li.appendChild(document.createTextNode(', or email hello@theclaimkit.com and tell me what you\'re facing.'));list.appendChild(li);status.textContent='No matches.';return;}
        status.textContent=r.length+(r.length>1?' places to look:':' place to look:');
        r.forEach(function(e){var li=document.createElement('li');var a=document.createElement('a');a.href=prefix+e.u;a.textContent=e.t;li.appendChild(a);if(e.p){var s=document.createElement('span');s.textContent=e.p;li.appendChild(s);}list.appendChild(li);});
        if(focusFirst){var a=list.querySelector('a');if(a)a.focus();}
      },function(){
        if(my!==seq) return; list.textContent=''; status.textContent='Search could not load.';
        var li=document.createElement('li'); li.className='none';
        var b=document.createElement('button'); b.type='button'; b.className='ck-search-retry'; b.textContent='Try again'; b.addEventListener('click',function(){status.textContent='Trying again\u2026';run(false);});
        var a=document.createElement('a'); a.href=prefix+'mid-claim.html#urgent-deal-with-these-today'; a.textContent='the full list of situations';
        li.appendChild(b); li.appendChild(document.createTextNode(' or look through ')); li.appendChild(a); li.appendChild(document.createTextNode('.')); list.appendChild(li);
      });
    }
    inp.addEventListener('input',function(){quiet=false;clearTimeout(t);t=setTimeout(function(){run(false);},160);});
    inp.addEventListener('search',function(){clearTimeout(t);run(false);});
    box.addEventListener('ck-sync',function(){clearTimeout(t);run(false);});
    inp.addEventListener('focus',function(){load(prefix).catch(function(){});});
    inp.addEventListener('keydown',function(ev){if(ev.key==='Enter'){quiet=false;ev.preventDefault();clearTimeout(t);run(true);}});
    /* Coming back to this page in the same tab: put your search back. Kept in this tab only. */
    function restore(){ try{var q0=sessionStorage.getItem(KEY); if(q0&&!inp.value){quiet=true;inp.value=q0; run(false);} }catch(e){} }
    if(!(box.getAttribute('data-top')==='1')){ restore(); window.addEventListener('pageshow',function(e){ if(e.persisted) restore(); }); }
  });
  window.__ckSearch=function(q){return search(q).map(function(e){return e.u;});};
})();
