(function(){
  var e=document.documentElement;
  var setting='device',prefs={};
  e.classList.add('js');
  try {
    setting=JSON.parse(localStorage.getItem('claim-kit-open-door-color-choice'))||'device';
    prefs=JSON.parse(localStorage.getItem('claim-kit-opendoor-appearance-v1'))||{};
  } catch {}
  e.dataset.theme=setting==='dark'||setting==='light'?setting:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  if(prefs.contrast)e.dataset.contrast='yes';
  if(['large','largest'].includes(prefs.size))e.dataset.text=prefs.size;
})();
