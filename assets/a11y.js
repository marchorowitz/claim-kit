// Claim Kit — accessibility bar. Text size, high contrast and listen (read aloud).
(function () {
  var root = document.documentElement;

  // Phone menu: one tidy row (brand + Menu), links open underneath
  var bar = document.querySelector('header .nav'), links = bar && bar.querySelector('nav');
  if (bar && links) {
    var mb = document.createElement('button');
    mb.type = 'button'; mb.className = 'menu-btn'; mb.textContent = 'Menu';
    mb.setAttribute('aria-expanded', 'false');
    links.id = links.id || 'site-nav'; mb.setAttribute('aria-controls', links.id);
    mb.addEventListener('click', function () {
      var open = bar.classList.toggle('open');
      mb.setAttribute('aria-expanded', String(open)); mb.textContent = open ? 'Close' : 'Menu';
    });
    bar.insertBefore(mb, links); bar.classList.add('has-menu');
  }
  var hc = document.getElementById('ck-contrast'); if (hc) hc.setAttribute('aria-label', 'High contrast');
  var lg = document.querySelector('.a11y a.btn'); if (lg) lg.setAttribute('aria-label', 'Language, Idioma');
  function load(k) { try { return localStorage.getItem('ck-' + k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem('ck-' + k, v); } catch (e) {} }

  // Text size: 100%, 120%, 140%
  var sizes = { '1': '1', '2': '1.2', '3': '1.4' };
  function setSize(s) {
    root.style.zoom = sizes[s] || '1';
    document.querySelectorAll('[data-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.size === s)); });
    save('size', s);
  }
  // High contrast
  function setContrast(on) {
    if (on) root.setAttribute('data-contrast', 'high'); else root.removeAttribute('data-contrast');
    var b = document.getElementById('ck-contrast'); if (b) b.setAttribute('aria-pressed', String(on));
    save('contrast', on ? '1' : '0');
  }
  setSize(load('size') || '1');
  setContrast(load('contrast') === '1');

  document.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () { setSize(b.dataset.size); });
  });
  var c = document.getElementById('ck-contrast');
  if (c) c.addEventListener('click', function () { setContrast(root.getAttribute('data-contrast') !== 'high'); });

  // Listen: reads the main content aloud, one paragraph at a time
  var listen = document.getElementById('ck-listen');
  var synth = window.speechSynthesis;
  if (!listen) return;
  if (!synth) { listen.hidden = true; return; }
  var queue = [], current = null, playing = false;
  function label(t) { listen.querySelector('span').textContent = t; listen.setAttribute('aria-pressed', String(playing)); }
  function stop() {
    playing = false; queue = []; synth.cancel();
    if (current) current.classList.remove('speaking'); current = null; label('Listen');
  }
  function next() {
    if (!playing) return;
    if (current) current.classList.remove('speaking');
    var el = queue.shift();
    if (!el) { stop(); return; }
    var text = el.innerText.trim();
    if (!text) { next(); return; }
    current = el; el.classList.add('speaking');
    var u = new SpeechSynthesisUtterance(text);
    u.lang = document.documentElement.lang || 'en';
    u.rate = 0.95;
    u.onend = next; u.onerror = next;
    synth.speak(u);
  }
  listen.addEventListener('click', function () {
    if (playing) { stop(); return; }
    var main = document.querySelector('article') || document.querySelector('main');
    queue = Array.from(main.querySelectorAll('h1,h2,h3,p,li,td,th')).filter(function (el) {
      return el.offsetParent !== null && !el.closest('li p') && !el.closest('.copy');
    });
    playing = true; label('Stop'); next();
  });
  window.addEventListener('pagehide', stop);
})();
