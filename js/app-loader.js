(function(){
  Promise.all([0,1,2,3].map(function(i){return fetch('js/p'+i+'.js?v=2').then(function(r){return r.text()})}))
  .then(function(parts){(0,eval)(parts.join(''))})
  .catch(function(e){console.error(e);document.body.insertAdjacentHTML('beforeend','<p style="padding:1rem;color:#9b3b2e">خطا در بارگذاری فروشگاه</p>');});
})();
