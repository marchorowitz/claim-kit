(() => {
  'use strict';
  const root=document.documentElement;
  const byId=id=>document.getElementById(id);
  const all=(selector,node=document)=>Array.from(node.querySelectorAll(selector));
  const mast=document.querySelector('.ck-mast');
  const notice=byId('runtime-message');
  const key='claim-kit-opendoor-appearance-v1';
  function read(k,otherwise){try{return JSON.parse(localStorage.getItem(k))??otherwise;}catch{return otherwise;}}
  function save(k,value){try{localStorage.setItem(k,JSON.stringify(value));}catch{}}
  const prefs=read(key,{});
  const device=window.matchMedia('(prefers-color-scheme: dark)');
  const colorKey='claim-kit-open-door-color-choice';
  let colorSetting=read(colorKey,'device');
  if(!['device','light','dark'].includes(colorSetting))colorSetting='device';
  function applyReading(){
    root.dataset.theme=colorSetting==='device'?(device.matches?'dark':'light'):colorSetting;
    root.dataset.text=['large','largest'].includes(prefs.size)?prefs.size:'normal';
    root.dataset.contrast=prefs.contrast?'yes':'no';
    const themeColors=all('meta[name="theme-color"]');
    if(themeColors.length && mast){
      const color=getComputedStyle(mast).backgroundColor;
      for(const tag of themeColors)tag.content=color;
    }
    for(const b of all('[data-color-choice]'))b.setAttribute('aria-pressed',String(b.dataset.colorChoice===colorSetting));
    byId('contrast').setAttribute('aria-pressed',String(Boolean(prefs.contrast)));
    all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===root.dataset.text)));
  }
  function preference(name,value){prefs[name]=value;save(key,prefs);applyReading();}
  for(const b of all('[data-color-choice]')){
    b.addEventListener('click',()=>{colorSetting=b.dataset.colorChoice;save(colorKey,colorSetting);applyReading();});
  }
  if(device.addEventListener)device.addEventListener('change',applyReading);
  else device.addListener(applyReading);
  byId('contrast').addEventListener('click',()=>preference('contrast',!prefs.contrast));
  all('[data-size]').forEach(b=>b.addEventListener('click',()=>preference('size',b.dataset.size)));
  applyReading();
  const menuToggle = byId('nav-toggle');
  const readingToggle = byId('reading-toggle');
  const wideMenu = window.matchMedia('(min-width: 72rem)');

  function setReading(open) {
    mast.dataset.reading = open ? 'open' : 'closed';
    readingToggle.setAttribute('aria-expanded', String(open));
    readingToggle.textContent = open ? 'Close options' : 'Display options';
  }
  function setMenu(open) {
    mast.dataset.menu = open ? 'open' : 'closed';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? 'Close' : 'Menu';
  }
  function closeDrawers() {
    setReading(false);
    setMenu(false);
  }
  menuToggle.addEventListener('click', () => {
    if (mast.dataset.menu === 'open') closeDrawers();
    else setMenu(true);
  });
  readingToggle.addEventListener('click', () => setReading(mast.dataset.reading !== 'open'));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (mast.dataset.reading === 'open') {
      setReading(false);
      readingToggle.focus();
    } else if (mast.dataset.menu === 'open') {
      setMenu(false);
      menuToggle.focus();
    }
  });
  function resizeNavigation() {
    const focus = document.activeElement;
    const inDrawer = byId('menu-drawer').contains(focus);
    const showMenu = !wideMenu.matches && mast.dataset.reading === 'open';
    setMenu(showMenu);
    if (!wideMenu.matches && !showMenu && inDrawer) menuToggle.focus({preventScroll:true});
    if (wideMenu.matches && focus === menuToggle) byId('site-nav').querySelector('a')?.focus();
  }
  if (wideMenu.addEventListener) wideMenu.addEventListener('change', resizeNavigation);
  else wideMenu.addListener(resizeNavigation);

  function focusNode(node){if(!node)return;if(!node.hasAttribute('tabindex'))node.setAttribute('tabindex','-1');node.focus({preventScroll:true});node.scrollIntoView({block:'start'});}
  document.querySelector('.skip').addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();focusNode(byId('main'));
  });
  const listen=byId('listen');
  let reading=false,ticket=0,utterance;
  function stop(){ticket++;reading=false;utterance=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();listen.textContent='Listen';listen.setAttribute('aria-pressed','false');}
  listen.addEventListener('click',()=>{
    if(reading){stop();return;}
    if(!('speechSynthesis' in window)){notice.textContent='Read aloud is unavailable in this browser.';return;}
    const chunks=byId('main').innerText.match(/[^.!?\n]+[.!?]*/g)||[];
    let i=0;const token=++ticket;reading=true;listen.setAttribute('aria-pressed','true');listen.textContent='Stop';
    function next(){if(token!==ticket||!reading)return;if(i>=chunks.length){stop();return;}utterance=new SpeechSynthesisUtterance(chunks[i++]);utterance.lang='en-US';utterance.onend=next;utterance.onerror=()=>{if(token===ticket)stop();};window.speechSynthesis.speak(utterance);}
    next();
  });
  window.addEventListener('pagehide',()=>{if(reading)stop();});

  const examples = document.querySelector('.more-examples');
  if (examples) {
    examples.addEventListener('click', () => {
      const expanded = examples.getAttribute('aria-expanded') === 'true';
      examples.setAttribute('aria-expanded', String(!expanded));
    });
    examples.hidden = false;
  }

  const jump = document.querySelector('.week-rail .jump');
  if (jump) {
    const wide = matchMedia('(min-width:43rem)');
    const sizeRail = () => {jump.open = wide.matches;};
    sizeRail(); wide.addEventListener('change', sizeRail);
    const details = all('.week-body .more'), toggle = document.querySelector('.all-detail');
    const sync = () => {
      const opened = details.length > 0 && details.every(detail => detail.open);
      toggle.setAttribute('aria-pressed', String(opened));
      toggle.textContent = opened ? 'Hide the detail' : 'Show all the detail';
    };
    details.forEach(detail => detail.addEventListener('toggle', sync));
    toggle.addEventListener('click', () => {
      const open = !details.every(detail => detail.open);
      details.forEach(detail => detail.open = open);
      sync();
    });
    const links = all('.jump a'), headings = links.map(link => byId(decodeURIComponent(link.hash.slice(1))));
    const trackSection = () => {
      let current = 0;
      headings.forEach((h, i) => { if (h && h.getBoundingClientRect().top <= innerHeight * .3) current = i; });
      links.forEach((a, i) => i === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
    };
    trackSection(); addEventListener('scroll',trackSection,{passive:true});
  }
  // Long guides: sections fold under "Read more". A link or search result that lands inside one opens it.
  const folds = all('details.read-more');
  if (folds.length) {
    const openFor = () => {
      let target; try { target = byId(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
      const fold = target && target.closest('details.read-more');
      if (fold && !fold.open) { fold.open = true; target.scrollIntoView(); }
    };
    openFor(); addEventListener('hashchange', openFor);
    document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href*="#"]'); if (a) setTimeout(openFor, 0); });
    const every = document.querySelector('.fold-all');
    if (every) {
      const note = document.createElement('span'); note.className = 'fold-note'; note.setAttribute('role', 'status'); every.after(note);
      const sync = () => {
        const opened = folds.every(f => f.open);
        every.setAttribute('aria-pressed', String(opened));
        every.textContent = opened ? 'Hide the detail' : 'Show all the detail';
        note.textContent = opened ? 'Every section below is now open. Scroll down to read.' : '';
      };
      folds.forEach(f => f.addEventListener('toggle', sync));
      every.addEventListener('click', () => { const open = !folds.every(f => f.open); folds.forEach(f => f.open = open); sync(); });
    }
  }
  let printState;
  addEventListener('beforeprint', () => {if (printState) return; printState=all('main details').map(d=>[d,d.open]); printState.forEach(([d])=>d.open=true);});
  addEventListener('afterprint', () => {if (printState) printState.forEach(([d,open])=>d.open=open); printState=null;});

})();
