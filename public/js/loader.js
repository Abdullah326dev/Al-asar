// Al-Asar Branded Preloader & Route Transition Loader

export function localizeLoader(lang) {
  const isUrdu = lang === 'ur';
  const titleEl = document.getElementById('loader-title');
  const subEl = document.getElementById('loader-subtitle');
  const capEl = document.getElementById('loader-caption');
  const loaderEl = document.getElementById('page-loader');

  if (titleEl) titleEl.textContent = isUrdu ? 'الاثر' : 'AL-ASAR';
  if (subEl) subEl.textContent = isUrdu ? 'لاء فرم' : 'LAW FIRM';
  if (capEl) {
    capEl.textContent = isUrdu
      ? 'آفس 396 · ڈسٹرکٹ کورٹس، منڈی بہاؤالدین'
      : 'Office 396 · District Courts, Mandi Bahauddin';
  }
  if (loaderEl) {
    loaderEl.setAttribute('aria-label', isUrdu ? 'الاثر لاء فرم لوڈ ہو رہی ہے' : 'Loading Al-Asar Law Firm');
  }
}

export function initPageLoader(lang, onComplete) {
  const loader = document.getElementById('page-loader');
  const bar = document.getElementById('loader-progress-bar');
  localizeLoader(lang);

  if (!loader) {
    document.body.classList.remove('is-loading');
    onComplete?.();
    return;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const setProgress = (pct) => {
    if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
  };

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    setProgress(1);
    window.setTimeout(() => {
      loader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      onComplete?.();
      window.setTimeout(() => loader.setAttribute('aria-hidden', 'true'), 700);
    }, reduced ? 0 : 180);
  };

  if (reduced) {
    dismiss();
    return;
  }

  // Smooth staged progress tied to initial paint & fonts/load
  setProgress(0.32);
  window.setTimeout(() => setProgress(0.68), 260);
  window.setTimeout(() => setProgress(0.88), 620);

  const minHold = new Promise((resolve) => window.setTimeout(resolve, 980));
  const fontsReady = document.fonts?.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
  const winLoaded =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => {
          window.addEventListener('load', resolve, { once: true });
          window.setTimeout(resolve, 1600);
        });

  Promise.all([minHold, fontsReady, winLoaded]).then(dismiss);
  // Hard failsafe so loader can never stick
  window.setTimeout(dismiss, 2400);
}

let routeTimer = null;

export function triggerRouteLoader(callback) {
  const bar = document.getElementById('route-loader');
  const outlet = document.getElementById('main-content');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (routeTimer) window.clearTimeout(routeTimer);

  if (reduced || !bar) {
    callback();
    return;
  }

  bar.classList.remove('is-done');
  bar.classList.add('is-active');
  if (outlet) outlet.classList.add('is-transitioning');

  routeTimer = window.setTimeout(() => {
    callback();
    requestAnimationFrame(() => {
      if (outlet) outlet.classList.remove('is-transitioning');
      bar.classList.remove('is-active');
      bar.classList.add('is-done');
      window.setTimeout(() => bar.classList.remove('is-done'), 320);
    });
  }, 190);
}
