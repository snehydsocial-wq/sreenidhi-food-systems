// Enquiry box: builds a WhatsApp message from the form and opens the visitor's own WhatsApp.
// Nothing is stored or sent from the website itself; the enquiry reaches us when they press send.
(function () {
  const PHONE = '918919589615';
  document.querySelectorAll('[data-order-box]').forEach(function (box) {
    const form = box.querySelector('form'), after = box.querySelector('[data-after]');
    const val = function (n) { return form.elements[n].value.trim().replace(/\s*\n\s*/g, ', '); };
    function message() {
      const lines = ['Hello Sreenidhi, we have an enquiry.', '',
        'Product: ' + box.dataset.product + (form.elements.size ? ', size ' + form.elements.size.value : ''),
        'Name: ' + val('name'), 'Business: ' + val('business'), 'We make: ' + val('make'), 'City: ' + val('city')];
      if (val('need')) lines.push('We need help with: ' + val('need'));
      return lines.join('\n');
    }
    // every field is checked here; what is missing is said in words next to it
    form.noValidate = true;
    const WORDS = { name: 'Enter your name.', business: 'Enter your business name.', make: 'Tell us what you make.', city: 'Enter your city.' };
    const fields = Object.keys(WORDS).map(function (n) { return form.elements[n]; });
    const good = function (el) { return el.value.trim().length > 0; };
    function mark(el, ok) {
      const holder = el.closest('label'); let note = holder.querySelector('.order-missing');
      if (!note) { if (ok) return; note = document.createElement('p'); note.className = 'order-missing'; note.id = 'missing-' + el.name; holder.append(note); }
      note.textContent = ok ? '' : WORDS[el.name]; note.hidden = ok; holder.classList.toggle('is-missing', !ok);
      if (ok) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); } else { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', note.id); }
    }
    let tried = false;
    form.addEventListener('input', function () { if (tried) fields.forEach(function (el) { mark(el, good(el)); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); tried = true;
      fields.forEach(function (el) { mark(el, good(el)); });
      const missing = fields.find(function (el) { return !good(el); });
      if (missing) { after.hidden = true; missing.focus(); return; }
      const url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message());
      after.hidden = false; after.querySelector('a').href = url;
      window.open(url, '_blank', 'noopener');
    });
    form.querySelector('[type="submit"]').disabled = false; // off in the page itself, so nothing can be sent before this script is ready
  });
  // a link straight to the form: pictures and scenes above it grow while loading, so settle on the form again, unless the visitor has started to move
  if (location.hash === '#order') {
    const target = document.getElementById('order'); let free = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { addEventListener(t, function () { free = true; }, { once: true, passive: true }); });
    const settle = function () { if (!free && target) target.scrollIntoView({ behavior: 'instant', block: 'start' }); };
    settle(); addEventListener('load', function () { settle(); [150, 500, 1100].forEach(function (ms) { setTimeout(settle, ms); }); });
  }
  // the small floating button hides while a bigger button or the form is on screen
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
