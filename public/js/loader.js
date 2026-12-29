// Al-Asar Branded Preloader & Route Transition Loader
import { logoMarkup } from './icons.js';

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
let routeCleanupTimer = null;

function getRouteTransition() {
  let curtain = document.getElementById('route-transition');
  if (curtain) return curtain;
  curtain = document.createElement('div');
  curtain.id = 'route-transition';
  curtain.className = 'route-transition';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = `
    <div class="route-transition-panel">
      <div class="route-transition-mark"></div>
    </div>`;
  document.body.appendChild(curtain);
  return curtain;
}

export function triggerRouteLoader(callback, lang = document.documentElement.lang.startsWith('ur') ? 'ur' : 'en') {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (routeTimer) window.clearTimeout(routeTimer);
  if (routeCleanupTimer) window.clearTimeout(routeCleanupTimer);

  if (reduced) {
    document.getElementById('route-transition')?.classList.remove('is-running');
    callback();
    return;
  }

  const curtain = getRouteTransition();
  curtain.classList.remove('is-running');
  curtain.dir = document.documentElement.dir || 'ltr';
  curtain.querySelector('.route-transition-mark').innerHTML = logoMarkup(lang);
  // Restart the short curtain animation even when navigation happens in quick succession.
  void curtain.offsetWidth;
  curtain.classList.add('is-running');

  routeTimer = window.setTimeout(() => {
    routeTimer = null;
    callback();
  }, 400);
  routeCleanupTimer = window.setTimeout(() => {
    curtain.classList.remove('is-running');
    routeCleanupTimer = null;
  }, 960);
}
