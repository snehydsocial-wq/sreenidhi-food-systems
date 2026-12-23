// The 40 days: scrolling moves the day counter and the mold. Without this file, or with reduced motion, day 40 simply shows.
(function () {
  const s = document.querySelector('[data-days]');
  if (s && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const q = function (x) { return s.querySelector(x); };
    const line = q('[data-line]'), day = q('[data-day]'), a = q('[data-state="a"]'), b = q('[data-state="b"]'), bar = q('[data-bar]'), markA = q('[data-mark="a"]'), mini = q('[data-mini]');
    const mold = { 1: q('[data-mold="1"]'), 2: q('[data-mold="2"]'), 3: q('[data-mold="3"]'), first: q('[data-mold="first"]') };
    const mix = function (x, from, to) { return Math.min(1, Math.max(0, (x - from) / (to - from))); };
    const put = function (el, text) { if (el.textContent !== text) el.textContent = text; };
    let queued = false;
    s.classList.add('is-live');
    function draw() {
      queued = false;
      const r = s.getBoundingClientRect(), p = mix(-r.top, 0, r.height - innerHeight);
      // it waits a moment on day 17 and on day 40
      const d = p < 0.42 ? 1 + 16 * mix(p, 0.05, 0.36) : 17 + 23 * mix(p, 0.46, 0.84), n = Math.floor(d + 1e-6);
      put(day, String(n));
      bar.style.transform = 'scaleX(' + d / 40 + ')';
      mold[1].style.opacity = mix(p, 0.352, 0.375); // starts on day 17, never before
      mold[2].style.opacity = mix(d, 18, 25);
      mold[3].style.opacity = mix(d, 26, 38);
      mold.first.style.opacity = mix(p, 0.84, 0.88);
      put(line, n < 17 ? 'Both cakes are fresh' : n < 40 ? 'Only one has fungus' : 'From 17 days to 40 days');
      put(a, n < 17 ? 'No fungus' : n < 40 ? 'Fungus' : '17 days'); markA.dataset.is = n < 17 ? 'good' : 'bad';
      put(b, n < 40 ? 'No fungus' : '40 days');
      // the jar lands on its cake as the scene arrives
      const land = 1 - Math.pow(1 - mix(-r.top, -innerHeight * 0.4, -innerHeight * 0.02), 3);
      mini.style.opacity = land; mini.style.transform = 'translateY(' + (land - 1) * 90 + '%) rotate(' + (6 + (1 - land) * 16) + 'deg)';
    }
    const ask = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
  }
  // the button says what is being ordered
  const form = document.querySelector('.bm-try form'), send = document.querySelector('[data-send]');
  if (form) form.addEventListener('change', function () { send.textContent = form.elements.pick.value === '1' ? 'Order 1 kg on WhatsApp' : 'Order on WhatsApp'; });
})();
