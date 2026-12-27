// Claim Kit: remembers which checklist lines you've ticked. Saved in this browser only; nothing is sent anywhere.
(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input.list-check'));
  if (!boxes.length) return;
  var KEY = 'ck-checks';
  /* If the browser won't save (private mode, storage blocked or full), the ticks are kept in this page for as long as it's open. */
  var mem = null;
  function load() { if (mem) return JSON.parse(JSON.stringify(mem)); try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); mem = null; return true; } catch (e) { mem = JSON.parse(JSON.stringify(d)); return false; } }
  var done = load(), kept = save(done);
  var first = boxes[0].closest('ul,ol');
  var bar = document.createElement('p'); bar.className = 'ck-checks-bar';
  var count = document.createElement('span'); count.setAttribute('role', 'status');
  var clear = document.createElement('button'); clear.type = 'button'; clear.textContent = 'Clear my ticks';
  bar.appendChild(count); bar.appendChild(clear);
  first.parentNode.insertBefore(bar, first);
  function paint() {
    var n = 0;
    boxes.forEach(function (b) { var on = !!done[b.dataset.key]; b.checked = on; b.closest('li').classList.toggle('done', on); if (on) n++; });
    count.textContent = n + ' of ' + boxes.length + ' ticked. ' + (kept ? 'Saved on this device, so you can come back to it.' : 'Your browser is not saving these, so they last until you close the page.');
    clear.hidden = !n;
  }
  boxes.forEach(function (b) {
    /* Read what is saved right now before changing one line, so a list open in another tab keeps its ticks. */
    b.addEventListener('change', function () { var on = b.checked; done = load(); if (on) done[b.dataset.key] = 1; else delete done[b.dataset.key]; kept = save(done); paint(); });
  });
  clear.addEventListener('click', function () { done = load(); boxes.forEach(function (b) { delete done[b.dataset.key]; }); kept = save(done); paint(); });
  /* Another tab changed the saved ticks, or this page came back from the browser's Back: show what is saved now. */
  window.addEventListener('storage', function (e) { if (!e.key || e.key === KEY) { done = load(); paint(); } });
  window.addEventListener('pageshow', function () { done = load(); paint(); });
  paint();
})();
