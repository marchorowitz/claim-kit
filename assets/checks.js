// Claim Kit: remembers which checklist lines you've ticked. Saved in this browser only; nothing is sent anywhere.
(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input.list-check'));
  if (!boxes.length) return;
  var KEY = 'ck-checks';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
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
    b.addEventListener('change', function () { if (b.checked) done[b.dataset.key] = 1; else delete done[b.dataset.key]; kept = save(done); paint(); });
  });
  clear.addEventListener('click', function () { boxes.forEach(function (b) { delete done[b.dataset.key]; }); kept = save(done); paint(); });
  paint();
})();
