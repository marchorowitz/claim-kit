/* "Back to where you were": a link to the page you just came from on this site. Runs in your browser. Nothing is sent anywhere. */
(function(){
  var clean=function(p){return p.replace(/index\.html$/,'');};
  var here=clean(location.pathname);
  var home=!!document.body.getAttribute('data-home');
  var h1=document.querySelector('article h1, main h1, h1');
  var title=home?'the home page':(h1?h1.textContent.trim():document.title);
  title=title.replace(/^Still dealing with (the .+)\?$/,'$1 page');
  /* Remember this page's name, in this tab only, so the next page can say where "back" goes. */
  var names={}; try{names=JSON.parse(sessionStorage.getItem('ck-names')||'{}');}catch(e){}
  names[here]=title; try{sessionStorage.setItem('ck-names',JSON.stringify(names));}catch(e){}
  /* Count the jumps made inside this page ("On this page" links), so Back can step over them to the page before. */
  var depth=0;
  function mark(){
    try{
      var st=history.state;
      if(st&&typeof st.ckD==='number'){ depth=st.ckD; }
      else{ var o={}; if(st&&typeof st==='object'){for(var k in st)o[k]=st[k];} o.ckD=depth; history.replaceState(o,''); }
    }catch(e){}
  }
  mark();
  window.addEventListener('hashchange',function(){
    try{ var st=history.state; if(st&&typeof st.ckD==='number'){depth=st.ckD;} else {depth+=1; mark();} }catch(e){}
  });
  if(home) return;
  /* The page you came from is whatever the browser says sent you here. */
  var from=null; try{var r=new URL(document.referrer); if(r.origin===location.origin) from=clean(r.pathname);}catch(e){}
  if(!from||from===here) return;
  var art=document.querySelector('article'); if(!art) return;
  var label=names[from]||'the page you were on';
  /* Pages people use to find their situation. Coming from one of these, the way back matters more than the next guide in the series. */
  var fromHub=/(\/|eaton\.html|palisades\.html|mid-claim\.html|standing-home\.html|two-year-checkup\.html|today\.html|who-do-i-need\.html|first-week\.html)$/.test(from);
  function link(cls){
    var p=document.createElement('p'); p.className='ck-back '+cls;
    var a=document.createElement('a'); a.href=from; a.textContent='← Back to '+(label.length>48?label.slice(0,46)+'…':label);
    a.addEventListener('click',function(ev){
      /* Use the browser's own history when it has that page right behind this one: you land where you were on the page, not at the top. */
      if(history.length>depth+1&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey&&!ev.altKey){ev.preventDefault();history.go(-(depth+1));}
    });
    p.appendChild(a); return p;
  }
  art.insertBefore(link('top'),art.firstChild);
  /* Sent to one section of a long page? Mark where that section ends, with the way back right there. */
  try{
    var id=decodeURIComponent(location.hash.slice(1)), tgt=id?document.getElementById(id):null;
    if(tgt&&art.contains(tgt)&&/^H[23]$/.test(tgt.tagName)){
      var lvl=+tgt.tagName[1], n=tgt.nextElementSibling, stop=null;
      while(n){ if(/^H[1-6]$/.test(n.tagName)&&+n.tagName[1]<=lvl){stop=n;break;} if(n.classList&&(n.classList.contains('pager')||n.classList.contains('page-end')||n.classList.contains('ck-back'))){stop=null;break;} n=n.nextElementSibling; }
      if(stop){
        var at=(stop.previousElementSibling&&stop.previousElementSibling.tagName==='HR')?stop.previousElementSibling:stop;
        var mark=link('section main'); var note=document.createElement('span'); note.className='ck-back-note'; note.textContent='That\u2019s the end of this section. The rest of this page covers other things.';
        mark.insertBefore(note,mark.firstChild); at.parentNode.insertBefore(mark,at);
      }
    }
  }catch(e){}
  var pager=art.querySelector('.pager'), end=art.querySelector('footer.page-end');
  var bottom=link('bottom'+(fromHub?' main':''));
  if(pager) pager.parentNode.insertBefore(bottom,pager); else if(end) end.parentNode.insertBefore(bottom,end); else art.appendChild(bottom);
  /* If the section marker already sits just above the end of the page, one back button is enough. */
  /* With that button showing, the link to the section's list is no longer the way "back": drop the word so the page has one Back. */
  try{ var up=art.querySelector('.pager a.prev'); if(up&&/^Back: /.test(up.textContent)) up.textContent=up.textContent.replace(/^Back: /,''); }catch(e){}
  var sec=art.querySelector('.ck-back.section');
  if(sec&&bottom.getBoundingClientRect().top-sec.getBoundingClientRect().bottom<1200) bottom.parentNode.removeChild(bottom);
  if(fromHub&&pager){
    var lab=pager.querySelector('a.next span'); if(lab&&/Do this next/.test(lab.textContent)) lab.textContent='Next guide in the series';
    var cheer=pager.querySelector('.cheer'); if(cheer) cheer.hidden=true;
    pager.classList.add('quiet');
  }
})();
