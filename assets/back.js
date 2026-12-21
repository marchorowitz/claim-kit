/* "Back to where you were": remembers the page you came from, in this tab only. Nothing is sent anywhere. */
(function(){
  var here=location.pathname.replace(/index\.html$/,'');
  function get(){try{return JSON.parse(sessionStorage.getItem('ck-trail')||'[]');}catch(e){return [];}}
  function set(t){try{sessionStorage.setItem('ck-trail',JSON.stringify(t.slice(-12)));}catch(e){}}
  var h1=document.querySelector('article h1, main h1, h1');
  var title=document.body.getAttribute('data-home')?'the home page':(h1?h1.textContent.trim():document.title);
  title=title.replace(/^Still dealing with (the .+)\?$/,'$1 page');
  var trail=get();
  // Going back: drop everything after the earlier visit to this page.
  for(var i=trail.length-1;i>=0;i--){ if(trail[i].u===here){ trail=trail.slice(0,i); break; } }
  var prev=trail.length?trail[trail.length-1]:null;
  trail.push({u:here,t:title}); set(trail);
  if(!prev||document.body.getAttribute('data-home')) return;
  var art=document.querySelector('article'); if(!art) return;
  function link(cls){
    var p=document.createElement('p'); p.className='ck-back '+cls;
    var a=document.createElement('a'); a.href=prev.u; a.textContent='← Back to '+(prev.t.length>48?prev.t.slice(0,46)+'…':prev.t);
    p.appendChild(a); return p;
  }
  art.insertBefore(link('top'),art.firstChild);
  var pager=art.querySelector('.pager'), end=art.querySelector('footer.page-end');
  var bottom=link('bottom');
  if(pager) pager.parentNode.insertBefore(bottom,pager); else if(end) art.insertBefore(bottom,end); else art.appendChild(bottom);
})();
