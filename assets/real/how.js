// The real clips in "How to use it". Each loads when it comes near and plays only while it is seen; one button stops them all.
// Without this file, with reduced motion or data saving, the still pictures simply stay.
(function () {
  document.querySelectorAll('.mf-how').forEach(function (s) {
    const clips = Array.from(s.querySelectorAll('video')), button = s.querySelector('button'), net = navigator.connection, seen = new Set();
    let wants = !matchMedia('(prefers-reduced-motion: reduce)').matches && !(net && net.saveData);
    function show() { s.classList.toggle('is-running', wants); button.setAttribute('aria-label', wants ? 'Pause the videos' : 'Play the videos'); }
    function go(v) {
      if (!wants || !seen.has(v)) return v.pause();
      if (!v.getAttribute('src')) { v.muted = true; v.src = v.dataset.src; }
      const p = v.play(); if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { wants = false; show(); } });
    }
    const near = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting && wants && !x.target.getAttribute('src')) { x.target.muted = true; x.target.src = x.target.dataset.src; } }); }, { rootMargin: '400px 0px' });
    const view = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) seen.add(x.target); else seen.delete(x.target); go(x.target); }); }, { threshold: 0.3 });
    clips.forEach(function (v) { v.addEventListener('playing', function () { v.classList.add('is-live'); }); near.observe(v); view.observe(v); });
    button.hidden = false; show();
    button.addEventListener('click', function () { wants = !wants; show(); clips.forEach(go); });
  });
})();
