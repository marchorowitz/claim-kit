/* Copy buttons: where the browser has no clipboard access, or refuses it, fall back to the older copy command,
   and if that fails too, put the text in a box, already selected, so it can be copied by hand. Success is only reported after a real copy. */
(() => {
  function oldCopy(text) {
    const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
    document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); return ok;
  }
  function byHand(text) {
    if (document.getElementById('letter')) return; /* letter pages select the letter itself */
    let box = document.getElementById('ck-manual-copy'); if (box) box.remove();
    box = document.createElement('div'); box.id = 'ck-manual-copy'; box.className = 'ck-manual-copy'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Copy this text');
    const p = document.createElement('p'); p.textContent = "Your browser wouldn't copy this for you. It's selected below: press Ctrl+C (or Cmd+C on a Mac), or press and hold it on a phone and choose Copy.";
    const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.rows = 8; t.setAttribute('aria-label', 'Text to copy');
    const c = document.createElement('button'); c.type = 'button'; c.textContent = 'Close'; c.addEventListener('click', () => box.remove());
    box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); box.remove(); } });
    box.append(p, t, c); document.body.appendChild(box); t.focus(); t.select();
  }
  const native = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText.bind(navigator.clipboard) : null;
  const writeText = text => (native ? native(text) : Promise.reject()).catch(() => { if (oldCopy(text)) return; byHand(text); throw new Error('copy failed'); });
  try {
    if (native) navigator.clipboard.writeText = writeText;
    else Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  } catch (e) {}
})();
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
  /* Search in the top bar: one button on every page that opens a search field under the bar. */
  const searchToggle = byId('search-toggle'), searchPanel = byId('top-search');
  function setSearch(open, focus) {
    if (!searchToggle || !searchPanel) return;
    searchPanel.hidden = !open; mast.dataset.search = open ? 'open' : 'closed';
    searchToggle.setAttribute('aria-expanded', String(open));
    searchToggle.setAttribute('aria-label', open ? 'Close search' : 'Search Claim Kit');
    const field = searchPanel.querySelector('input'), box = searchPanel.querySelector('.ck-top-search');
    if (!open && field) field.value = '';
    if (box) box.dispatchEvent(new Event('ck-sync'));
    if (open) { closeDrawers(); if (field && focus !== false) field.focus(); }
  }
  if (searchToggle) {
    /* Keyboard order follows what you see: after the menu links on a wide screen, before Menu on a narrow one. */
    const placeSearch = () => { const drawer = byId('menu-drawer'); if (wideMenu.matches) drawer.after(searchToggle); else menuToggle.before(searchToggle); };
    placeSearch(); wideMenu.addEventListener('change', placeSearch);
    searchToggle.addEventListener('click', () => setSearch(searchPanel.hidden));
    /* composedPath, not contains: a button that removes itself when clicked (Try again) is still a click inside the bar */
    document.addEventListener('click', event => { if (!searchPanel.hidden && !event.composedPath().includes(mast)) setSearch(false); });
  }
  menuToggle.addEventListener('click', () => {
    if (mast.dataset.menu === 'open') closeDrawers();
    else { setSearch(false); setMenu(true); }
  });
  readingToggle.addEventListener('click', () => { const open = mast.dataset.reading !== 'open'; if (open) setSearch(false); setReading(open); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (searchPanel && !searchPanel.hidden) { setSearch(false); searchToggle.focus(); return; }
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
    /* Land on the page's own heading, past the menu of guides, so the next Tab is inside the article. */
    event.preventDefault();const title=document.querySelector('main article h1, main h1');if(title)title.classList.add('skip-landed');focusNode(title||byId('main'));
  });
  const listen=byId('listen');
  let reading=false,ticket=0,utterance;
  function stop(){ticket++;reading=false;utterance=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();listen.textContent='Listen';listen.setAttribute('aria-pressed','false');}
  listen.addEventListener('click',()=>{
    if(reading){stop();return;}
    if(!('speechSynthesis' in window)){notice.textContent='Read aloud is unavailable in this browser.';return;}
    /* Read the article itself, in order, including "Read more" sections that are closed, each part in its own language. */
    const title=document.querySelector('main h1'); const root=(title&&title.closest('article'))||byId('main');
    const closed=all('details.read-more:not([open])',root); closed.forEach(d=>{d.open=true;});
    const VOICE={en:'en-US',es:'es-US',zh:'zh-CN',ko:'ko-KR',hy:'hy-AM',tl:'fil-PH',vi:'vi-VN'};
    const SKIP='button,script,style,.sr,.skip,.ck-back,.jump,.pager,.ck-checks-bar,summary,.letter-tools,[hidden],[aria-hidden="true"]';
    const blockOf=node=>{let el=node.parentElement;while(el&&el!==root&&/^(inline|inline-block|contents)$/.test(getComputedStyle(el).display))el=el.parentElement;return el||root;};
    const parts=[];let last=null;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    for(let n=walker.nextNode();n;n=walker.nextNode()){
      const el=n.parentElement;
      if(!n.data.trim()||!el||el.closest(SKIP)||!el.getClientRects().length)continue;
      const block=blockOf(n);
      if(block!==last){const code=((block.closest('[lang]')||document.documentElement).getAttribute('lang')||'en').slice(0,2).toLowerCase();parts.push({lang:VOICE[code]||'en-US',text:''});last=block;}
      parts[parts.length-1].text+=n.data;
    }
    closed.forEach(d=>{d.open=false;});
    const chunks=[];parts.forEach(part=>{(part.text.replace(/\s+/g,' ').trim().match(/[^.!?\u3002\uff01\uff1f]+[.!?\u3002\uff01\uff1f]*/g)||[]).forEach(t=>{if(t.trim())chunks.push({text:t.trim(),lang:part.lang});});});
    let i=0;const token=++ticket;reading=true;listen.setAttribute('aria-pressed','true');listen.textContent='Stop';
    function next(){if(token!==ticket||!reading)return;if(i>=chunks.length){stop();return;}const piece=chunks[i++];utterance=new SpeechSynthesisUtterance(piece.text);utterance.lang=piece.lang;utterance.onend=next;utterance.onerror=()=>{if(token===ticket)stop();};window.speechSynthesis.speak(utterance);}
    next();
  });
  window.addEventListener('pagehide',()=>{if(reading)stop();});

  const examples = document.querySelector('.more-examples');
  if (examples) {
    examples.addEventListener('click', () => {
      const expanded = examples.getAttribute('aria-expanded') === 'true';
      examples.setAttribute('aria-expanded', String(!expanded));
      const label=examples.querySelector('span')||examples; if(!examples.dataset.more) examples.dataset.more=label.textContent; label.textContent=expanded?examples.dataset.more:'Show fewer examples';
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
