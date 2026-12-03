(function(){
  var html=document.documentElement;
  // remember an explicit language choice (used only to send returning visitors to /en/)
  document.querySelectorAll('.lang a[data-lang]').forEach(function(a){
    a.addEventListener('click',function(){try{localStorage.setItem('lang',a.dataset.lang);}catch(e){}});
  });

  var hdr=document.getElementById('hdr');
  if(hdr){
    var onScroll=function(){hdr.classList.toggle('solid',window.scrollY>40||document.body.classList.contains('doc'));};
    window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  }

  // copy the LinkedIn briefing
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    var label=btn.textContent;
    btn.addEventListener('click',function(){
      var el=document.getElementById(btn.dataset.copy), text=el.innerText, status=document.getElementById('copy-status');
      function done(){btn.textContent=btn.dataset.done; if(status) status.textContent=btn.dataset.done; setTimeout(function(){btn.textContent=label;},2500);}
      function fallback(){var r=document.createRange(); r.selectNodeContents(el); var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); try{document.execCommand('copy'); done();}catch(e){}}
      if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback);} else fallback();
    });
  });

  // video facade: YouTube loads only after a click
  document.querySelectorAll('.facade[data-yt]').forEach(function(b){
    b.addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';
      f.title=b.getAttribute('aria-label'); f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true;
      b.replaceWith(f);
    });
  });

  // reveal on scroll
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }
})();
