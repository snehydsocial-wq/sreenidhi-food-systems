(function () {
  // the picture follows the mouse; without a mouse it wipes once and rests half and half
  const w = document.querySelector('.sol-wipe');
  if (w && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    w.addEventListener('pointermove', function (e) { const r = w.getBoundingClientRect(); w.classList.add('is-held'); w.style.setProperty('--w', Math.min(92, Math.max(8, (e.clientX - r.left) / r.width * 100)) + '%'); });
    w.addEventListener('pointerleave', function () { w.style.setProperty('--w', '50%'); });
  }
  // the small WhatsApp button steps aside where the big ones are
  const float = document.querySelector('.floating-whatsapp'), ask = document.querySelector('.sol-ask');
  if (float && ask) new IntersectionObserver(function (l) { float.classList.toggle('is-away', l[0].isIntersecting); }, { rootMargin: '-25% 0px' }).observe(ask);
})();
