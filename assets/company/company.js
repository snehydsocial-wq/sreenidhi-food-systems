// About, contact, industry front page, 404. The page is complete without this file.
(function () {
  if (!('IntersectionObserver' in window)) return;
  // the small floating button hides while the big WhatsApp button is on screen
  const float = document.querySelector('.floating-whatsapp'), big = new Set();
  const io = new IntersectionObserver(function (l) {
    l.forEach(function (x) { big[x.isIntersecting ? 'add' : 'delete'](x.target); });
    float.classList.toggle('is-away', big.size > 0);
  });
  if (float) document.querySelectorAll('.c-big, .c-chips, .c-pick, .c-doors, .c-write').forEach(function (e) { io.observe(e); });
  // the example chat arrives message by message
  const chat = document.querySelector('.c-buy');
  if (chat && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    chat.classList.add('is-live');
    const seen = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); seen.unobserve(x.target); } }); }, { rootMargin: '0px 0px -22% 0px' });
    chat.querySelectorAll('li').forEach(function (e) { seen.observe(e); });
  }
})();
