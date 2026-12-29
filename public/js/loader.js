// Al-Asar Branded Preloader & Route Transition Loader
export function localizeLoader(lang) {
  const isUrdu = lang === 'ur';
  const titleEl = document.getElementById('loader-title');
  const capEl = document.getElementById('loader-caption');
  const loaderEl = document.getElementById('page-loader');

  if (titleEl) titleEl.textContent = isUrdu ? 'العصر' : 'AL-ASAR';
  if (capEl) {
    capEl.textContent = isUrdu
      ? 'آفس 396 · ڈسٹرکٹ کورٹس، منڈی بہاؤالدین'
      : 'Office 396 · District Courts, Mandi Bahauddin';
  }
  if (loaderEl) {
    loaderEl.setAttribute('aria-label', isUrdu ? 'العصر لاء فرم لوڈ ہو رہی ہے' : 'Loading Al-Asar Law Firm');
  }
}

export function initPageLoader(lang, onComplete) {
  const loader = document.getElementById('page-loader');
  localizeLoader(lang);

  if (!loader) {
    document.body.classList.remove('is-loading');
    onComplete?.();
    return;
  }

  loader.remove();
  document.body.classList.remove('is-loading');
  onComplete?.();
}

export function triggerRouteLoader(callback) {
  callback();
}
