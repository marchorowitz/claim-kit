(function(){
  var e=document.documentElement;
  var setting='dark',prefs={};   // dark unless the reader has picked otherwise in Display options
  e.classList.add('js');
  try {
    setting=JSON.parse(localStorage.getItem('claim-kit-open-door-color-choice'))||'dark';
    prefs=JSON.parse(localStorage.getItem('claim-kit-opendoor-appearance-v1'))||{};
  } catch {}
  e.dataset.theme=setting==='dark'||setting==='light'?setting:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  if(prefs.contrast)e.dataset.contrast='yes';
  if(['large','largest'].includes(prefs.size))e.dataset.text=prefs.size;
})();
