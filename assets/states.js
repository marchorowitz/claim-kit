(function(){
  var S=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","District of Columbia","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Puerto Rico","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
  var WRITTEN={"California":"california.html","Florida":"florida.html"};
  var NEXT=["Texas","Louisiana","North Carolina","Colorado","Hawaii","New York","New Jersey"];
  var sel=document.getElementById('state'), out=document.getElementById('state-out');
  if(!sel||!out) return;
  S.forEach(function(s){var o=document.createElement('option');o.value=s;o.textContent=s+(WRITTEN[s]?' (ready)':'');sel.appendChild(o);});
  function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;}
  sel.addEventListener('change',function(){
    out.textContent='';
    var s=sel.value; if(!s) return;
    if(WRITTEN[s]){
      var p=el('p'); var a=el('a','Open the '+s+' notes','do-next'); a.href=WRITTEN[s]; p.appendChild(a); out.appendChild(p); return;
    }
    out.appendChild(el('p',s+" isn't written yet."+(NEXT.indexOf(s)>-1?" It's on the list for the next round.":"")+" Until it is, here's how to get the same answers.",'note'));
    var p1=el('p'); p1.appendChild(document.createTextNode('1. Find the '+s+' insurance department: '));
    var a1=el('a','state insurance department directory (NAIC)'); a1.href='https://content.naic.org/state-insurance-departments'; a1.target='_blank'; a1.rel='noopener'; p1.appendChild(a1); out.appendChild(p1);
    out.appendChild(el('p','2. Paste this into your AI:'));
    var q=el('blockquote',null,'prompt');
    var text='I live in '+s+' and have a home insurance claim after a disaster. Using official sources only (state statutes, regulations and the '+s+' insurance department), find the current rules on: (1) how fast an insurer must acknowledge, respond to and decide a claim; (2) how long living costs (ALE) last after a declared disaster; (3) how long I have to collect full replacement cost; (4) my deadline to sue; (5) public adjuster fee caps; (6) matching undamaged materials; (7) how to file a complaint. Give the citation and a link for each, tell me anything you could not confirm, and add the deadlines to my deadline tracker.';
    q.appendChild(el('span','Prompt','prompt-label'));
    q.appendChild(el('p',text));
    var b=el('button','Copy','copy'); b.type='button';
    b.addEventListener('click',function(){navigator.clipboard.writeText(text).then(function(){try{if(window.ckTrack)window.ckTrack('ck-state-prompt-copy')}catch(e){}b.textContent='Copied'},function(){try{if(window.ckTrack)window.ckTrack('ck-copy-failed')}catch(e){}b.textContent='Select and copy'});});
    q.appendChild(b); out.appendChild(q);
    out.appendChild(el('p','3. Check what it finds against the official page before you rely on it. AI can get laws wrong.'));
  });
})();
