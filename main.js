// The Analyst's Notebook — small helpers. No libraries needed.

// 1. Category filter on the home page
(function () {
  const buttons = document.querySelectorAll('.filters button');
  const entries = document.querySelectorAll('.entry');
  if (!buttons.length) return;
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.dataset.filter;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      entries.forEach(function (e) {
        e.hidden = !(cat === 'all' || e.dataset.cat === cat);
      });
    });
  });
})();

// 2. Subscribe form — opens the reader's email app with a pre-filled request.
//    Change SUBSCRIBE_EMAIL to your own address. Later you can swap this for
//    a newsletter service (Buttondown, Mailchimp, Substack) — see README.
const SUBSCRIBE_EMAIL = 'kaboolis@outlook.com';
(function () {
  const form = document.querySelector('.subscribe');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const email = form.querySelector('input[type=email]').value.trim();
    const msg = form.querySelector('.form-msg');
    if (!email) { msg.textContent = 'Enter your email address to subscribe.'; return; }
    window.location.href = 'mailto:' + SUBSCRIBE_EMAIL +
      '?subject=' + encodeURIComponent('Subscribe me to The Analyst\'s Notebook') +
      '&body=' + encodeURIComponent('Please add ' + email + ' to the mailing list.');
    msg.textContent = 'Your email app has opened. Send the message to finish subscribing.';
  });
})();

// 3. SIP calculator (only on pages that include it)
(function () {
  const calc = document.querySelector('.calc');
  if (!calc) return;
  const fmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const amount = calc.querySelector('#sip-amount');
  const rate = calc.querySelector('#sip-rate');
  const years = calc.querySelector('#sip-years');
  const out = {
    invested: calc.querySelector('#out-invested'),
    gain: calc.querySelector('#out-gain'),
    total: calc.querySelector('#out-total')
  };
  function run() {
    const P = Math.max(0, parseFloat(amount.value) || 0);
    const r = Math.max(0, parseFloat(rate.value) || 0) / 1200;
    const n = Math.max(0, Math.round((parseFloat(years.value) || 0) * 12));
    // Future value of a monthly SIP paid at the start of each month
    const fv = r === 0 ? P * n : P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = P * n;
    out.invested.textContent = fmt.format(invested);
    out.gain.textContent = fmt.format(fv - invested);
    out.total.textContent = fmt.format(fv);
  }
  [amount, rate, years].forEach(function (el) { el.addEventListener('input', run); });
  run();
})();

// 4. Current year in the footer
document.querySelectorAll('.year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
