// The loop videos. Each loads only when it is near, plays only while it is seen, and the words over it follow its clock.
// Without this file, with reduced motion, or if a phone refuses to play it, the finished picture and its words simply show.
(function () {
  document.querySelectorAll('[data-loop]').forEach(function (s) {
    const v = s.querySelector('video'), button = s.querySelector('.lp-play'), dots = Array.from(s.querySelectorAll('.lp-dots button')), day = s.querySelector('[data-day]'), bar = s.querySelector('[data-bar]'), clock = s.querySelector('[data-clock]');
    const words = Array.from(s.querySelectorAll('[data-t]')).map(function (el) { return { el: el, on: null, t: el.dataset.t.split(';').map(function (x) { return x.split(',').map(Number); }) }; });
    const path = day && JSON.parse(day.dataset.day), phone = matchMedia('(max-width:760px)'), net = navigator.connection;
    let near = false, seen = false, settled = false, wants = !matchMedia('(prefers-reduced-motion: reduce)').matches && !(net && net.saveData), started = false;
    function draw() {
      const t = v.currentTime;
      words.forEach(function (w) { const on = w.t.some(function (x) { return t >= x[0] && t < x[1]; }); if (on !== w.on) { w.on = on; w.el.classList.toggle('is-on', on); } });
      dots.forEach(function (d, i) { d.firstElementChild.style.setProperty('--k', Math.min(1, Math.max(0, t / v.duration * dots.length - i)) || 0); });
      // the clock: turns while the fungus grows, then rests
      if (clock) { const k = Math.min(1, t / Number(clock.dataset.clock)); clock.style.setProperty('--m', k * 4320 + 'deg'); clock.style.setProperty('--h', k * 360 + 'deg'); }
      if (path) {
        let n = path[path.length - 1][1]; for (let i = 1; i < path.length; i++) if (t <= path[i][0]) { const a = path[i - 1], b = path[i]; n = a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); break; }
        const text = String(Math.floor(n + 1e-6)); if (day.textContent !== text) day.textContent = text; bar.style.transform = 'scaleX(' + n / 40 + ')';
      }
    }
    function tick() { if (v.paused) return; draw(); requestAnimationFrame(tick); }
    function load() { const src = phone.matches ? v.dataset.tall : v.dataset.wide; if (v.getAttribute('src') !== src) { s.classList.remove('is-live'); v.muted = true; v.src = src; } }
    function go() {
      if (near && settled && wants) load();
      if (seen && wants) { load(); const p = v.play(); if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { wants = false; s.classList.remove('is-running'); } }); } else v.pause();
    }
    v.addEventListener('playing', function () { started = true; s.classList.add('is-live', 'is-running'); requestAnimationFrame(tick); });
    v.addEventListener('pause', function () { if (!wants) s.classList.remove('is-running'); });
    v.addEventListener('seeked', function () { if (started) draw(); });
    phone.addEventListener('change', go);
    // the first screen loads first: the video waits for the first scroll, or until the page has been quiet for a while
    const settle = function () { if (!settled) { settled = true; go(); } };
    addEventListener('scroll', settle, { passive: true, once: true }); addEventListener('load', function () { setTimeout(settle, 4000); });
    button.hidden = false;
    button.addEventListener('click', function () { wants = !wants || v.paused; button.setAttribute('aria-label', wants ? 'Pause the video' : 'Play the video'); go(); });
    if (!wants) button.setAttribute('aria-label', 'Play the video');
    new IntersectionObserver(function (l) { near = l[l.length - 1].isIntersecting; go(); }, { rootMargin: '700px 0px' }).observe(s);
    new IntersectionObserver(function (l) { seen = l[l.length - 1].isIntersecting; go(); }, { threshold: 0.3 }).observe(s.querySelector('.lp-frame'));
    // home: the four bars, and the four words in the opening, go straight to their story
    function jump(i) {
      wants = true; near = true; load(); const to = function () { v.currentTime = i * v.duration / dots.length + 0.02; };
      if (v.readyState) to(); else v.addEventListener('loadedmetadata', to, { once: true }); if (seen) go();
    }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { jump(i); }); });
    if (dots.length) document.querySelectorAll('.h-four a').forEach(function (a, i) { a.addEventListener('click', function () { jump(i); }); });
  });
})();
