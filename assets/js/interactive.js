/* Extra interactions, added automatically. */
(function () {
'use strict';
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s, c) { return (c || document).querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

if (!reduce && 'IntersectionObserver' in window) {
  var secs = $$('section, .sec');
  if (secs.length) {
    document.documentElement.classList.add('has-reveal');
    secs.forEach(function (s) { s.classList.add('reveal'); });
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    secs.forEach(function (s) { ro.observe(s); });
  }
}

var rows = $$('.lrow'), ledger = $('.ledger');
if (ledger && rows.length) {
  var kinds = { 'trade-confirm-qa': 'internship', 'expense-report-tool': 'internship', 'data-quality-analysis': 'internship', 'albert': 'personal' };
  rows.forEach(function (r) { r.setAttribute('data-kind', kinds[r.getAttribute('data-key')] || 'internship'); });
  var bar = document.createElement('div');
  bar.className = 'pfilter'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Filter projects');
  bar.innerHTML = '<button type="button" data-filter="all" aria-pressed="true">All</button>' +
    '<button type="button" data-filter="internship" aria-pressed="false">Internship</button>' +
    '<button type="button" data-filter="personal" aria-pressed="false">Personal</button>';
  ledger.parentNode.insertBefore(bar, ledger);
  $$('button', bar).forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      $$('button', bar).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      rows.forEach(function (r) { r.hidden = !(f === 'all' || r.getAttribute('data-kind') === f); });
    });
  });
}

var mail = $('a[href^="mailto:"]');
if (mail) {
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'copy-btn'; btn.textContent = 'Copy email';
  btn.setAttribute('data-copy', mail.getAttribute('href').replace('mailto:', ''));
  mail.parentNode.appendChild(btn);
  btn.addEventListener('click', function () {
    var old = btn.textContent;
    function done() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = old; }, 1600); }
    if (navigator.clipboard) navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(done, done); else done();
  });
}
})();
