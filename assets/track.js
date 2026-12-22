/* Claim Kit: privacy-safe counting with GoatCounter.
   Loads before GoatCounter's count.js. Two jobs:
   1. Trim what a normal page view sends: no query strings beyond safe campaign tags,
      a canonical page path, and only the referring site's address (no path or query).
   2. ckTrack(name): count an action by a fixed name from the list below.
   Nothing a visitor types, copies or downloads is ever sent: names and titles are fixed
   text in this file, and the only page detail sent is this page's own canonical path.
   No cookies, no IDs, nothing stored. If GoatCounter is blocked, nothing here breaks. */
(function () {
  'use strict';
  var w = window, d = document;

  /* ---------- 1. Clean the page view ---------- */
  var SAFE_Q = { ref: 1, utm_source: 1, utm_medium: 1, utm_campaign: 1 };
  var SAFE_V = /^[A-Za-z0-9._-]{1,40}$/;
  try {
    if (location.search) {
      var keep = [];
      location.search.slice(1).split('&').forEach(function (pair) {
        var i = pair.indexOf('='), k = i < 0 ? pair : pair.slice(0, i), v = i < 0 ? '' : pair.slice(i + 1);
        try { k = decodeURIComponent(k); v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { return; }
        if (SAFE_Q[k] && SAFE_V.test(v)) keep.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
      });
      var clean = keep.length ? '?' + keep.join('&') : '';
      if (clean !== location.search && w.history && history.replaceState)
        history.replaceState(history.state, '', location.pathname + clean + location.hash);
    }
  } catch (e) {}

  var SAFE_PATH = /^\/[A-Za-z0-9._\/-]{0,120}$/;
  function pagePath() {
    try {
      var c = d.querySelector('link[rel="canonical"][href]');
      if (c) {
        var a = d.createElement('a'); a.href = c.href;
        if (SAFE_PATH.test(a.pathname)) return a.pathname;
      }
      if (/isn.t here/.test(d.title)) return '/404';
      return SAFE_PATH.test(location.pathname) ? location.pathname : '/other';
    } catch (e) { return '/other'; }
  }
  function siteOnly(ref) {
    try {
      if (!ref) return '';
      var a = d.createElement('a'); a.href = ref;
      if (!/^https?:$/.test(a.protocol)) return '';
      return a.protocol + '//' + a.hostname + '/';
    } catch (e) { return ''; }
  }
  w.goatcounter = w.goatcounter || {};
  /* Page views: canonical path only, referrer cut to the site it came from. */
  w.goatcounter.path = function () { return pagePath(); };
  w.goatcounter.referrer = function (r) { return siteOnly(r); };
  w.goatcounter.title = function () { return d.title.slice(0, 120); };

  /* ---------- 2. Events: fixed names only ---------- */
  var TITLES = {
    'ck-prompt-copy': 'Copied a prompt',
    'ck-template-copy': 'Copied a sample letter',
    'ck-template-ai-copy': 'Copied a sample letter with the AI prompt',
    'ck-say-copy': 'Copied what to say',
    'ck-page-copy': 'Copied a page\'s full text',
    'ck-email-copy': 'Copied the email address',
    'ck-questionnaire-results': 'Got questionnaire results',
    'ck-questionnaire-ai-copy': 'Copied questionnaire results for AI',
    'ck-questionnaire-helper-copy': 'Copied the helper note',
    'ck-state-prompt-copy': 'Copied the state rules prompt',
    'ck-copy-failed': 'A copy button fell back to select-and-copy',
    'ck-print': 'Opened print',
    'ck-search': 'Searched',
    'ck-search-zero-results': 'Search found nothing',
    'ck-search-select': 'Opened a search result',
    'ck-roadmap-step-done': 'Ticked a roadmap step',
    'ck-roadmap-complete': 'Ticked every roadmap step',
    'ck-video-play': 'Played the ABC7 video',
    'ck-open-chatgpt': 'Opened ChatGPT',
    'ck-open-claude': 'Opened Claude',
    'ck-open-other-ai': 'Opened another AI',
    'ck-feedback-open': 'Opened the feedback form',
    'ck-updates-open': 'Opened the updates sign-up',
    'ck-github-open': 'Opened GitHub',
    'ck-instagram-open': 'Opened Instagram',
    'ck-email-open': 'Clicked an email address',
    'ck-out-resource': 'Opened an outside resource',
    'ck-out-official': 'Opened a government or official site',
    'ck-out-other': 'Opened another outside site'
  };
  var FILES = {
    'contents-inventory.xlsx': 'ck-download-contents-inventory',
    'money-map.xlsx': 'ck-download-money-map',
    'money-tracker.csv': 'ck-download-money-tracker',
    'ale-log.csv': 'ck-download-ale-log',
    'communications-log.csv': 'ck-download-communications-log',
    'deadline-tracker.csv': 'ck-download-deadline-tracker',
    'team-interview-log.csv': 'ck-download-team-interview-log',
    'test-results-by-location.csv': 'ck-download-test-results',
    'warning-signs-log.csv': 'ck-download-warning-signs-log',
    'claim-kit-all.txt': 'ck-download-full-text',
    'claim-kit-start.txt': 'ck-download-start-text',
    'llms.txt': 'ck-download-llms-txt',
    'claim-kit.zip': 'ck-download-skill'
  };
  Object.keys(FILES).forEach(function (f) { TITLES[FILES[f]] = 'Download requested: ' + f; });
  TITLES['ck-download-request'] = 'Download requested';

  var last = {};
  function track(name) {
    try {
      if (!TITLES.hasOwnProperty(name)) return;          /* allowlist only */
      var now = Date.now();
      if (last[name] && now - last[name] < 1200) return;  /* double clicks and duplicate listeners */
      last[name] = now;
      var send = function () {
        try {
          if (!w.goatcounter || typeof w.goatcounter.count !== 'function') return false;
          w.goatcounter.count({ path: name, title: TITLES[name], referrer: pagePath(), event: true, no_session: true });
          return true;
        } catch (e) { return true; }
      };
      if (!send()) setTimeout(send, 2500);                  /* count.js still loading: one retry, then drop */
    } catch (e) {}
  }
  w.ckTrack = track;

  /* ---------- Clicks on links: downloads and outside sites ---------- */
  var AI = [[/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, 'ck-open-chatgpt'], [/(^|\.)claude\.ai$/, 'ck-open-claude'],
            [/(^|\.)gemini\.google\.com$|(^|\.)copilot\.microsoft\.com$|(^|\.)perplexity\.ai$|(^|\.)meta\.ai$/, 'ck-open-other-ai']];
  var OFFICIAL = /\.gov$|\.ca\.us$|insurance\.ca\.gov$|naic\.org$|myfloridacfo\.com$|recovery\.lacounty\.gov$/;
  var RESOURCE = /(^|\.)(uphelp\.org|efsurvivors\.net|efru\.la|standinghomes\.la|watchduty\.org|211\.org|extremeweathersurvivors\.org|napia\.com|aiha\.org|bbb\.org|laist\.com|caltech\.edu|climatecentral\.org|doi\.org|gobgc\.org|earthquakeauthority\.com|consumerfinance\.gov|cfpnet\.com|abc7\.com)$/;
  function linkEvent(a) {
    var href = a.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) return 'ck-email-open';
    var u = d.createElement('a'); u.href = a.href;
    var file = (u.pathname.split('/').pop() || '').toLowerCase();
    if (u.hostname === location.hostname || u.hostname === 'theclaimkit.com' || u.hostname === 'www.theclaimkit.com') {
      if (FILES[file]) return FILES[file];
      if (/\.(xlsx|csv|zip|txt)$/.test(file)) return 'ck-download-request';
      return null;                                         /* ordinary page links are counted as page views */
    }
    if (!/^https?:$/.test(u.protocol)) return null;
    var h = u.hostname.replace(/^www\./, '');
    for (var i = 0; i < AI.length; i++) if (AI[i][0].test(h)) return AI[i][1];
    if (h === 'docs.google.com' && /\/forms\//.test(u.pathname)) return /Get updates/i.test(a.textContent) ? 'ck-updates-open' : 'ck-feedback-open';
    if (h === 'github.com') return 'ck-github-open';
    if (h === 'instagram.com') return 'ck-instagram-open';
    if (h === 'fonts.googleapis.com' || h === 'youtube-nocookie.com') return null;
    if (OFFICIAL.test(h)) return 'ck-out-official';
    if (RESOURCE.test(h)) return 'ck-out-resource';
    return 'ck-out-other';
  }
  d.addEventListener('click', function (ev) {
    try {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      if (a.closest('.ck-search-results')) { track('ck-search-select'); return; }
      var name = linkEvent(a);
      if (name) track(name);
    } catch (e) {}
  }, true);
})();
