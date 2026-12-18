// Seasonal layer for the home page. The main content and contact links are static.
(() => {
  const root = document.documentElement;
  const end = Date.UTC(2027, 0, 14, 21); // 15 January, 00:00 in Moscow.
  const year = document.querySelector('[data-copyright-year]');
  function updateYear() {
    if (year) year.textContent = String(new Date(Date.now() + 3 * 3600000).getUTCFullYear());
  }
  updateYear();
  const dialog = document.getElementById('wish');
  const flakes = document.getElementById('flakes');
  const toggle = document.querySelector('.weather');
  if (Date.now() >= end || !dialog || !flakes || !toggle) return;

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !preference.matches;
  try { if (sessionStorage.getItem('leontev-quiet-winter') === '1') enabled = false; } catch (_) {}

  function showSnow() {
    if (enabled && !flakes.childElementCount) {
      const group = document.createDocumentFragment();
      const count = window.matchMedia('(max-width: 760px)').matches ? 26 : 54;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('i');
        const size = 1 + Math.random() * 2.8;
        const x = i % 3 === 0 ? Math.random() * 100 : (i % 2 === 0 ? Math.random() * 10 : 90 + Math.random() * 10);
        dot.style.cssText = `left:${x}%;width:${size}px;height:${size}px;animation-duration:${10 + Math.random()*13}s;animation-delay:${-Math.random()*23}s;opacity:${.28 + Math.random()*.54}`;
        group.appendChild(dot);
      }
      flakes.appendChild(group);
    }
    flakes.hidden = !enabled;
    toggle.title = enabled ? 'Остановить снег' : 'Включить снег';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-pressed', String(enabled));
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    try {
      if (enabled) sessionStorage.removeItem('leontev-quiet-winter');
      else sessionStorage.setItem('leontev-quiet-winter', '1');
    } catch (_) {}
    showSnow();
  });
  preference.addEventListener?.('change', event => {
    if (event.matches) { enabled = false; showSnow(); }
  });

  if (typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-wish]').forEach(control => {
      control.addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
    });
    dialog.querySelector('.exit').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  } else {
    document.querySelectorAll('.gift, [data-wish]').forEach(el => el.hidden = true);
  }

  root.dataset.look = 'winter';
  showSnow();
  // Also handle returning to a tab retained across the end of the holidays.
  let expiry;
  function checkSeason() {
    window.clearTimeout(expiry);
    updateYear();
    if (Date.now() >= end) {
      if (dialog.open) dialog.close();
      delete root.dataset.look;
      flakes.hidden = true;
      flakes.replaceChildren();
      document.removeEventListener('visibilitychange', checkSeason);
      window.removeEventListener('pageshow', checkSeason);
    } else {
      expiry=window.setTimeout(checkSeason,Math.max(250,Math.min(86400000, end-Date.now())));
    }
  }
  checkSeason();
  document.addEventListener('visibilitychange', checkSeason);
  window.addEventListener('pageshow', checkSeason);
})();
