// Hero product pages. The two foods are a loop video now (assets/loop/loop.js).
(function () {
  const form = document.querySelector('.bm-try form'), send = document.querySelector('[data-send]');
  if (form) form.addEventListener('change', function () { send.textContent = form.elements.pick.value === 'other' ? 'Order on WhatsApp' : form.dataset.first.replace(/[\d.]+(?= kg)/, form.elements.pick.value); });
})();
