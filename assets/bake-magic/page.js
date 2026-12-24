// The 40 days are a loop video now (assets/loop/loop.js).
(function () {
  // the button says what is being ordered
  const form = document.querySelector('.bm-try form'), send = document.querySelector('[data-send]');
  if (form) form.addEventListener('change', function () { send.textContent = form.elements.pick.value === '1' ? 'Order 1 kg on WhatsApp' : 'Order on WhatsApp'; });
})();
