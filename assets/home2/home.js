// Home page: the opening changes food by food; scrolling shows each problem, then the fix.
// Without this file, or with reduced motion, one photo and all four pairs simply show.
(function () {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hero = document.querySelector('.h-hero');
  const photos = Array.from(hero.querySelectorAll('.h-photos img')), run = hero.querySelector('.h-run'), pause = hero.querySelector('.h-pause');
  if (!still) {
    // the line ticks like a clock: hold, snap one food to the left with motion blur, hold
    const n = photos.length, HOLD = 950, SNAP = 420, NS = 'http://www.w3.org/2000/svg';
    const last = run.lastElementChild; if (!last.textContent.endsWith(',')) last.textContent += ',';
    const set = run.innerHTML.replace(/<\/a>\s+<a/g, '</a><a'); run.innerHTML = '<span class="h-line">' + set + set + set + '</span>'; run.classList.add('is-live');
    const line = run.firstElementChild, words = Array.from(line.children);
    // blur sideways only, on the visible strip only, and only while it moves
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
    svg.innerHTML = '<filter id="h-blur" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0"/></filter>'; hero.appendChild(svg);
    const blur = svg.querySelector('feGaussianBlur');
    let at = 0, from = 0, moving = false, since = 0, was = 0, before = 0, seen = true, stopped = false, held = false, side = 0, left = [];
    const place = function (x) { line.style.transform = 'translate3d(' + (side - x) + 'px,0,0)'; };
    function measure() {
      side = parseFloat(getComputedStyle(hero).paddingLeft); left = words.map(function (w) { return w.offsetLeft - words[0].offsetLeft; });
      if (!moving) place(left[at]);
    }
    const light = function () { words.forEach(function (w, i) { w.classList.toggle('is-on', i === at); }); };
    function show(i) { photos.forEach(function (p, k) { p.classList.toggle('is-on', k === i); }); }
    function frame(now) {
      requestAnimationFrame(frame);
      const gap = Math.min(50, now - before); before = now;
      if (!moving) {
        if (stopped || held || !seen) { since = now; return; }
        if (now - since < HOLD) return;
        if (at === n) { at = 0; light(); place(left[0]); } // same picture, back at the start of the loop
        from = left[at]; was = from; at++; moving = true; since = now; light();
        const p = photos[at % n]; if (p.complete && p.naturalWidth) show(at % n);
      }
      const t = Math.min(1, (now - since) / SNAP), u = t - 1, x = from + (left[at] - from) * (1 + 1.9 * u * u * u + 0.9 * u * u); // a small overshoot, then it settles
      place(x);
      const b = Math.min(34, Math.abs(x - was) / Math.max(8, gap) * 7); was = x;
      if (t < 1 && b > 0.6) { blur.setAttribute('stdDeviation', b.toFixed(1) + ' 0'); run.style.filter = 'url(#h-blur)'; } else run.style.filter = '';
      if (t === 1) { moving = false; since = now; }
    }
    measure(); light(); addEventListener('resize', measure); if (document.fonts) document.fonts.ready.then(measure);
    requestAnimationFrame(function (t) { before = since = t; frame(t); });
    // the other photos come one after the other, the next one needed first
    const fetchNext = function (i) { const p = photos[i]; if (!p) return; const on = function () { fetchNext(i + 1); }; if (!p.dataset.src) return on(); p.onload = p.onerror = on; p.src = p.dataset.src; };
    addEventListener('load', function () { fetchNext(0); });
    new IntersectionObserver(function (l) { seen = l[0].isIntersecting; }).observe(hero);
    // it waits while a finger or the mouse is on it, so the word can be pressed
    let letGo = 0;
    const hold = function () { clearTimeout(letGo); held = true; }, go = function (ms) { clearTimeout(letGo); letGo = setTimeout(function () { held = false; }, ms); };
    run.addEventListener('pointerenter', hold); run.addEventListener('pointerdown', hold);
    run.addEventListener('pointerleave', function (e) { go(e.pointerType === 'mouse' ? 0 : 600); }); run.addEventListener('pointercancel', function () { go(600); });
    addEventListener('pageshow', function () { go(0); }); // coming back with the back button
    pause.hidden = false;
    pause.addEventListener('click', function () { stopped = !stopped; pause.textContent = stopped ? 'Play' : 'Pause'; });
  }
  // the small WhatsApp button steps aside where a bigger button is on screen
  const float = document.querySelector('.floating-whatsapp'), big = new Set(), io = new IntersectionObserver(function (l) {
    l.forEach(function (x) { big[x.isIntersecting ? 'add' : 'delete'](x.target); }); float.classList.toggle('is-away', big.size > 0);
  }, { rootMargin: '-35% 0px' });
  io.observe(hero); io.observe(document.querySelector('.h-ask'));
  const help = document.querySelector('.h-help'), steps = Array.from(help.querySelectorAll('.h-step')), dots = Array.from(help.querySelectorAll('.h-dots i'));
  if (still) return;
  help.classList.add('is-live');
  let queued = false;
  function draw() {
    queued = false;
    const r = help.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) * steps.length, on = Math.min(steps.length - 1, Math.floor(p));
    steps.forEach(function (s, i) { s.classList.toggle('is-on', i === on); s.classList.toggle('is-both', i < on || (i === on && p - i > 0.3)); });
    dots.forEach(function (d, i) { d.style.setProperty('--k', Math.min(1, Math.max(0, p - i))); });
  }
  const ask = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
  // the four words in the opening go straight to their picture
  hero.querySelectorAll('.h-four a').forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); scrollTo({ top: help.offsetTop + (help.offsetHeight - innerHeight) * (i + 0.5) / steps.length, behavior: 'smooth' }); });
  });
})();
