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
