/* Claim Kit search. Runs in your browser. What you type is never sent anywhere. */
(function(){
  var boxes=document.querySelectorAll('.ck-search'); if(!boxes.length) return;
  var STOP={};'a an the my our your i we you me is are was were am be been it its this that of to in on at for with and or but if so do does did have has had not no they them their he she his her what how when where why which who can could should would will just get got about from into out up as by than then there here very really too also still more any some all'.split(' ').forEach(function(w){STOP[w]=1;});
  var GROUPS=['bank mortgage lender servicer','check payment paid pay money funds','housing hotel living ale temporary airbnb','smell smoke odor soot ash smoky','hygienist cih testing test tested','euo examination oath','ror reservation rights','exhausted tired worn overwhelmed burnout stressed stress crushing','respond responding quiet silent ghosting ignoring callback answer return','cleaned cleaning clean','afford gap underinsured short','time extension extend longer','denied denial deny refuse refused rejected','estimate scope xactimate','contractor builder','changed change new different switched another','belongings contents stuff things inventory','lawyer attorney legal','sue lawsuit suit deadline','wet water flood leak mold','rebuild rebuilding repair repairs','tenant renter rent renting landlord','anniversary checkup'];
  var SYN={};GROUPS.forEach(function(g){var w=g.split(' ').map(stem);w.forEach(function(x){SYN[x]=(SYN[x]||[]).concat(w);});});
  function stem(w){w=w.replace(/'s$/,'');if(w.length>5&&/ing$/.test(w))w=w.slice(0,-3);else if(w.length>4&&/ed$/.test(w))w=w.slice(0,-2);else if(w.length>3&&/s$/.test(w)&&!/ss$/.test(w))w=w.slice(0,-1);return w;}
  function toks(s){return (s||'').toLowerCase().replace(/[’']/g,"'").replace(/won't/g,'not').replace(/can't/g,'not').replace(/n't/g,' not').replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(function(w){return w&&!STOP[w];}).map(stem);}
  var IDX=null,loading=null;
  function load(prefix){
    if(IDX) return Promise.resolve(IDX);
    if(!loading) loading=fetch(prefix+'assets/search-index.json').then(function(r){return r.json();}).then(function(d){
      d.forEach(function(e){var m={};toks(e.t).forEach(function(w){m[w]=Math.max(m[w]||0,4);});toks(e.k).forEach(function(w){m[w]=Math.max(m[w]||0,3);});toks(e.p).forEach(function(w){m[w]=Math.max(m[w]||0,1);});e.m=m;});
      IDX=d;return d;});
    return loading;
  }
  function search(q){
    var qt=toks(q); if(!qt.length) return [];
    var res=[];
    IDX.forEach(function(e){
      var s=0,hit=0;
      qt.forEach(function(w){
        var best=e.m[w]||0;
        if(!best&&SYN[w]) SYN[w].forEach(function(x){if(e.m[x])best=Math.max(best,e.m[x]*0.8);});
        if(!best&&w.length>=4) for(var k in e.m){if(k.indexOf(w)===0||(k.length>=4&&w.indexOf(k)===0)){best=Math.max(best,e.m[k]*0.6);}}
        if(best){s+=best;hit++;}
      });
      if(!hit) return;
      s=s*(hit/qt.length)*(e.s?1.5:1);
      res.push([s,e]);
    });
    res.sort(function(a,b){return b[0]-a[0];});
    var seen={},out=[];
    res.forEach(function(r){if(out.length<6&&!seen[r[1].u]&&r[0]>=res[0][0]*0.45){seen[r[1].u]=1;out.push(r[1]);}});
    /* a disaster's own page always comes first when the search names it */
    IDX.forEach(function(e){if(e.n&&qt.some(function(w){return e.n.indexOf(w)>=0;})){out=out.filter(function(o){return o.u!==e.u;});out.unshift(e);out=out.slice(0,6);}});
    return out;
  }
  boxes.forEach(function(box,n){
    var prefix=box.getAttribute('data-prefix')||'';
    var id='ck-q'+n;
    var lab=document.createElement('label'); lab.htmlFor=id; lab.textContent=box.getAttribute('data-label')||"What's happening with your claim?";
    var inp=document.createElement('input'); inp.type='search'; inp.id=id; inp.autocomplete='off'; inp.placeholder='For example: my bank has my check'; inp.setAttribute('aria-describedby',id+'-h');
    var hint=document.createElement('p'); hint.id=id+'-h'; hint.className='ck-search-hint'; hint.textContent='Type it in your own words. What you type stays on this device.';
    var status=document.createElement('p'); status.className='ck-search-status'; status.setAttribute('role','status'); status.setAttribute('aria-live','polite');
    var list=document.createElement('ul'); list.className='ck-search-results';
    box.appendChild(lab); box.appendChild(inp); box.appendChild(hint); box.appendChild(status); box.appendChild(list);
    var t=null;
    function run(){
      var q=inp.value.trim(); list.textContent=''; if(q.length<3){status.textContent='';return;}
      load(prefix).then(function(){
        var r=search(q); list.textContent='';
        if(!r.length){status.textContent='';var li=document.createElement('li');li.className='none';li.appendChild(document.createTextNode('Nothing matched that. Try fewer words, look through '));var a=document.createElement('a');a.href=prefix+'mid-claim.html';a.textContent='the full list of situations';li.appendChild(a);li.appendChild(document.createTextNode(', or email hello@theclaimkit.com and tell me what you\'re facing.'));list.appendChild(li);status.textContent='No matches.';return;}
        status.textContent=r.length+(r.length>1?' places to look:':' place to look:');
        r.forEach(function(e){var li=document.createElement('li');var a=document.createElement('a');a.href=prefix+e.u;a.textContent=e.t;li.appendChild(a);if(e.p){var s=document.createElement('span');s.textContent=e.p;li.appendChild(s);}list.appendChild(li);});
      },function(){status.textContent='Search could not load. Use the list below.';});
    }
    inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(run,160);});
    inp.addEventListener('focus',function(){load(prefix).catch(function(){});});
    inp.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();clearTimeout(t);run();var a=list.querySelector('a');if(a)a.focus();}});
  });
  window.__ckSearch=function(q){return search(q).map(function(e){return e.u;});};
})();
