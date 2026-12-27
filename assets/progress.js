// Claim Kit — remembers which roadmap steps you've ticked. Saved in this browser only; nothing is sent anywhere.
(function () {
  var KEY = 'ck-done';
  /* If the browser won't save (private mode, storage blocked or full), the ticks are kept in this page for as long as it's open. */
  var mem = null;
  function load() { if (mem) return JSON.parse(JSON.stringify(mem)); try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); mem = null; } catch (e) { mem = JSON.parse(JSON.stringify(d)); } }
  var done = load();
  var ticks = Array.from(document.querySelectorAll('.tick,.road-check'));
  function paint() {
    ticks.forEach(function (b) {
      var on = !!done[b.dataset.key];
      if (b.matches('input')) b.checked=on;
      else b.setAttribute('aria-pressed', String(on));
      b.closest('li').classList.toggle('done', on);
    });
    resume();
  }
  function resume() {
    var box = document.getElementById('resume');
    if (!box) return;
    var count = Object.keys(done).filter(function (k) { return done[k]; }).length;
    box.textContent = '';
    if (!count) { box.hidden = true; return; }
    var next = ticks.filter(function (b) { return !done[b.dataset.key]; })[0];
    var s = document.createElement('span');
    if (next) {
      var a = next.closest('li').querySelector('a');
      s.appendChild(document.createTextNode('Welcome back. ' + count + ' done. Your next step: '));
      var l = document.createElement('a'); l.href = a.getAttribute('href');
      l.textContent = a.querySelector('span').textContent + ' (' + a.querySelector('.time').textContent + ')';
      s.appendChild(l);
    } else {
      s.textContent = 'Every step on the roadmap is ticked. That is a lot of work done.';
    }
    var r = document.createElement('button'); r.type = 'button'; r.textContent = 'Start over';
    r.addEventListener('click', function () { done = {}; save(done); paint(); });
    box.appendChild(s); box.appendChild(r); box.hidden = false;
  }
  ticks.forEach(function (b) {
    b.addEventListener(b.matches('input') ? 'change' : 'click', function () {
      var on = b.matches('input') ? b.checked : b.getAttribute('aria-pressed') !== 'true'; done = load(); /* the latest saved ticks, so another open tab's ticks are kept */
      if (on) done[b.dataset.key] = true; else delete done[b.dataset.key]; save(done); paint();
      try {
        if (window.ckTrack && done[b.dataset.key]) {
          window.ckTrack('ck-roadmap-step-done');
          if (ticks.every(function (t) { return done[t.dataset.key]; })) window.ckTrack('ck-roadmap-complete');
        }
      } catch (e) {}
    });
  });
  window.addEventListener('storage', function (e) { if (!e.key || e.key === KEY) { done = load(); paint(); } });
  window.addEventListener('pageshow', function () { done = load(); paint(); });
  paint();
})();
