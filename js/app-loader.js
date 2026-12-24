(function(){
  function run(code){ (0,eval)(code); }
  Promise.all([
    fetch('js/app-a.js?v=1').then(r=>r.text()),
    fetch('js/app-b.js?v=1').then(r=>r.text())
  ]).then(function(parts){ run(parts[0]+parts[1]); })
  .catch(function(e){ console.error(e); document.body.insertAdjacentHTML('beforeend','<p style="padding:1rem;color:#9b3b2e">خطا در بارگذاری فروشگاه</p>'); });
})();
