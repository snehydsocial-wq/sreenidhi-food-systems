// Hero product pages: scrolling moves the two foods. Without this file, or with reduced motion, the finished picture simply shows.
(function () {
  const s = document.querySelector('[data-scene]');
  if (s && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const mix = function (x, a, b) { return Math.min(1, Math.max(0, (x - a) / (b - a))); };
    const get = function (k) { return Array.from(s.querySelectorAll('[data-' + k + ']')).map(function (el) { return { el: el, v: el.dataset[k].split(',').map(function (x) { return isNaN(x) ? x : Number(x); }) }; }); };
    const ins = get('in'), outs = get('out'), grows = get('grow'), dulls = get('dull'), title = s.querySelector('[data-lines]'), lines = JSON.parse(title.dataset.lines), mini = s.querySelector('[data-land]');
    let queued = false;
    s.classList.add('is-live');
    function draw() {
      queued = false;
      const r = s.getBoundingClientRect(), p = mix(-r.top, 0, r.height - innerHeight);
      ins.forEach(function (x) { x.el.style.opacity = mix(p, x.v[0], x.v[1]); });
      outs.forEach(function (x) { const k = mix(p, x.v[0], x.v[1]); x.el.style.opacity = 1 - k; if (x.el.classList.contains('is-cube')) x.el.style.transform = 'translateY(' + -60 * k + '%) scale(' + (1 - k * 0.5) + ')'; });
      grows.forEach(function (x) { const k = x.v[2] + (1 - x.v[2]) * (1 - Math.pow(1 - mix(p, x.v[0], x.v[1]), 2)); x.el.style.transform = x.v[3] === 'y' ? 'scaleY(' + k + ')' : 'scale(' + k + ')'; });
      dulls.forEach(function (x) { const k = mix(p, x.v[0], x.v[1]); x.el.style.filter = k ? 'saturate(' + (1 - 0.4 * k) + ') brightness(' + (1 - 0.16 * k) + ')' : ''; });
      let say = lines[0][1]; lines.forEach(function (l) { if (p >= l[0]) say = l[1]; }); if (title.textContent !== say) title.textContent = say;
      if (mini) { const land = 1 - Math.pow(1 - mix(-r.top, -innerHeight * 0.4, -innerHeight * 0.02), 3); mini.style.opacity = land; mini.style.transform = 'translateY(' + (land - 1) * 90 + '%) rotate(' + (6 + (1 - land) * 16) + 'deg)'; }
    }
    const ask = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
  }
  const form = document.querySelector('.bm-try form'), send = document.querySelector('[data-send]');
  if (form) form.addEventListener('change', function () { send.textContent = form.elements.pick.value === 'other' ? 'Order on WhatsApp' : form.dataset.first.replace(/[\d.]+(?= kg)/, form.elements.pick.value); });
})();
