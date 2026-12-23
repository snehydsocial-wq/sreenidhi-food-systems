// Order box: builds the WhatsApp message from the form and opens the buyer's own WhatsApp.
// Nothing is stored or sent from the website itself; the order reaches us when the buyer presses send.
(function () {
  const PHONE = '918919589615';
  document.querySelectorAll('[data-order-box]').forEach(function (box) {
    const form = box.querySelector('form');
    const product = box.dataset.product;
    const kg = form.elements.kg, other = box.querySelector('[data-other]');
    const preview = box.querySelector('[data-preview]'), after = box.querySelector('[data-after]');
    const val = function (n) { return form.elements[n].value.trim().replace(/\s*\n\s*/g, ', '); };
    function quantity() {
      const picked = form.querySelector('input[name="pick"]:checked').value;
      if (picked === 'demo') return 'Demo pack';
      return picked === 'other' ? (kg.step % 1 ? Number(kg.value) : Math.floor(Number(kg.value))) || 0 : Number(picked);
    }
    function message(blank) {
      const gap = function (n, text) { return val(n) || (blank ? text : ''); };
      return ['Hi Sreenidhi, I want to order:', '',
        'Product: ' + product,
        'Quantity: ' + (quantity() || '…') + (quantity() === 'Demo pack' ? '' : box.dataset.unit ? ' filter' + (Number(quantity()) === 1 ? '' : 's') : ' kg') + (form.elements.size ? ', size ' + form.elements.size.value : ''),
        'Business: ' + gap('business', '…'),
        'Deliver to: ' + gap('address', '…') + ', ' + gap('city', '…') + ' - ' + gap('pin', '…'), '',
        'This is for our business, not for home or personal use.',
        'Please confirm the price and delivery.'].join('\n');
    }
    function refresh() {
      const isOther = form.querySelector('input[name="pick"]:checked').value === 'other';
      other.hidden = !isOther; kg.disabled = !isOther; kg.required = isOther;
      if (preview) preview.textContent = message(true);
    }
    form.addEventListener('input', refresh);
    form.addEventListener('change', function (e) { refresh(); if (e.target.value === 'other') kg.focus(); });
    // every field and the tick are checked here; what is missing is said in words next to it
    form.noValidate = true;
    const WORDS = { kg: 'Enter how much you need.', business: 'Enter your business name.', address: 'Add your building, street and area.', city: 'Enter your city.', pin: 'Enter your 6-digit PIN code.', agree: 'Tick this box to order.' };
    const good = function (el) { return el.disabled || (el.type === 'checkbox' ? el.checked : el.value.trim().length >= Math.max(1, el.minLength) && el.validity.valid); };
    function mark(el, ok) {
      const holder = el.closest('label'); const inside = holder.classList.contains('field'); let note = inside ? holder.querySelector('.order-missing') : holder.nextElementSibling;
      if (!note || !note.classList.contains('order-missing')) { if (ok) { holder.classList.remove('is-missing'); el.removeAttribute('aria-invalid'); return; } note = document.createElement('p'); note.className = 'order-missing'; note.id = 'missing-' + el.name; if (inside) holder.append(note); else holder.after(note); }
      note.textContent = ok ? '' : el.dataset.missing || WORDS[el.name]; note.hidden = ok; holder.classList.toggle('is-missing', !ok);
      if (ok) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); } else { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', note.id); }
    }
    const fields = Object.keys(WORDS).map(function (n) { return form.elements[n]; }).filter(Boolean);
    // people type a PIN as 500 001; keep only its digits
    const pin = form.elements.pin; pin.maxLength = 12; pin.addEventListener('input', function () { const d = pin.value.replace(/\D/g, '').slice(0, 6); if (d !== pin.value) pin.value = d; });
    let tried = false;
    ['input', 'change'].forEach(function (t) { form.addEventListener(t, function () { if (tried) fields.forEach(function (el) { mark(el, good(el)); }); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); tried = true;
      fields.forEach(function (el) { mark(el, good(el)); });
      const missing = fields.find(function (el) { return !good(el); });
      if (missing) { after.hidden = true; missing.focus(); return; }
      const url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message(false));
      after.hidden = false; after.querySelector('a').href = url;
      window.open(url, '_blank', 'noopener');
    });
    refresh();
    form.querySelector('[type="submit"]').disabled = false; // off in the page itself, so nothing can be sent before this script is ready
  });
  // a link straight to the order: pictures and scenes above it grow while loading, so settle on the form again, unless the buyer has started to move
  if (location.hash === '#order') {
    const target = document.getElementById('order'); let free = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { addEventListener(t, function () { free = true; }, { once: true, passive: true }); });
    const settle = function () { if (!free && target) target.scrollIntoView({ behavior: 'instant', block: 'start' }); };
    settle(); addEventListener('load', function () { settle(); [150, 500, 1100].forEach(function (ms) { setTimeout(settle, ms); }); });
  }
  // the small floating button hides while a bigger order button or the form is on screen
  const float = document.querySelector('.floating-order'), big = document.querySelectorAll('.jar-hero, .hp-photo, .order-box, .hp-ask');
  if (float && 'IntersectionObserver' in window) {
    const seen = new Set();
    const io = new IntersectionObserver(function (list) {
      list.forEach(function (x) { seen[x.isIntersecting ? 'add' : 'delete'](x.target); });
      float.classList.toggle('is-away', seen.size > 0);
    }, { rootMargin: '-15% 0px' });
    big.forEach(function (b) { io.observe(b); });
  }
})();
