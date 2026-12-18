/* Redesign 2027: motion for the course page and the homepage block.
   Adds .in when an animated element enters the viewport; CSS does the rest.
   No tracking, no third parties. Reduced motion: everything is shown at once. */
(function () {
  var els = document.querySelectorAll('[data-anim]');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.35 });
  els.forEach(function (e) { io.observe(e); });
})();

/* Teaser video: plays muted and looped only while it is in view; the button pauses it.
   Reduced motion: it stays on its poster, the button can still play it. */
(function () {
  var v = document.getElementById('crsvid');
  if (!v) return;
  var b = document.querySelector('.crsplay');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var chosen = false;
  function label() { b.textContent = v.paused ? 'Play' : 'Pause'; b.setAttribute('aria-label', (v.paused ? 'Play' : 'Pause') + ' the teaser'); }
  b.hidden = false; label();
  v.addEventListener('play', label); v.addEventListener('pause', label);
  b.addEventListener('click', function () { chosen = true; if (v.paused) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause(); });
  if (still || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (chosen) return;
      if (en.isIntersecting) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause();
    });
  }, { threshold: 0.4 }).observe(v);
})();
