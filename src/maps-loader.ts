/**
 * Google Maps JavaScript API loader & quota guard for Al-Asar Law Firm.
 * Bundled by Vite so `import.meta.env.VITE_GOOGLE_MAPS_API_KEY` resolves
 * in both dev and production without hardcoding credentials.
 */

interface OfficeMapOptions {
  lat: number;
  lng: number;
  title: string;
  address: string;
  hours: string;
  directionsHref: string;
  directionsLabel: string;
  coordinatesLabel: string;
  lang: 'ur' | 'en';
}

interface QuotaWindow extends Window {
  gm_authFailure?: () => void;
  google?: {
    maps?: {
      importLibrary?: (name: string) => Promise<Record<string, unknown>>;
      [key: string]: unknown;
    };
  };
  __alAsarMaps?: {
    mountOfficeMap: (container: HTMLElement | null, options: OfficeMapOptions) => Promise<void>;
  };
}

const MAPS_ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const MAPS_QUOTA_DOC_URL =
  'https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors';

const gmpWindow = window as QuotaWindow;
let quotaBannerShown = false;
let loaderPromise: Promise<void> | null = null;
let loadedLang: string | null = null;

function getApiKey(): string {
  return String(import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
}

function showQuotaBanner(): void {
  if (quotaBannerShown || document.getElementById('gmp-quota-banner')) return;
  quotaBannerShown = true;

  const banner = document.createElement('div');
  banner.id = 'gmp-quota-banner';
  banner.className = 'gmp-quota-banner';
  banner.setAttribute('role', 'status');
  banner.setAttribute('aria-live', 'polite');

  const span = document.createElement('span');
  span.append('Google Maps Platform quota reached. If you are the app owner, visit ');

  const link = document.createElement('a');
  link.href = MAPS_QUOTA_DOC_URL;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'maps developer site';

  span.append(link, ' for instructions to update your account.');
  banner.appendChild(span);
  document.body.prepend(banner);
}

// Tier 1: Register global auth/quota listeners immediately at module root
gmpWindow.gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  origConsoleError(...args);
  const message = args.map((arg) => String(arg)).join(' ');
  if (message.includes('OverQuotaMapError') || message.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

window.addEventListener('gmp-quota-exceeded', showQuotaBanner);

function ensureMapsBootstrap(apiKey: string, lang: 'ur' | 'en'): Promise<void> {
  if (gmpWindow.google?.maps?.importLibrary && loadedLang === lang) {
    return Promise.resolve();
  }
  if (loaderPromise && loadedLang === lang) {
    return loaderPromise;
  }

  loadedLang = lang;
  loaderPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById('gmp-js-api-script');
    if (existingScript && gmpWindow.google?.maps?.importLibrary) {
      resolve();
      return;
    }
    if (existingScript) {
      existingScript.remove();
    }

    // Use the dynamic library import callback pattern without inline scripts (CSP-safe)
    const callbackName = '__alAsarGmpInit';
    const mapsRoot = (gmpWindow.google = gmpWindow.google || {});
    const mapsObj = (mapsRoot.maps = mapsRoot.maps || {});

    const params = new URLSearchParams({
      key: apiKey,
      v: 'weekly',
      libraries: 'maps,marker',
      language: lang === 'ur' ? 'ur' : 'en',
      region: 'PK',
      loading: 'async',
      callback: `google.maps.${callbackName}`,
    });

    mapsObj[callbackName] = () => {
      resolve();
    };

    const script = document.createElement('script');
    script.id = 'gmp-js-api-script';
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    script.onerror = () => {
      loaderPromise = null;
      reject(new Error('Google Maps JavaScript API could not be loaded.'));
    };

    document.head.appendChild(script);
  });

  return loaderPromise;
}

function renderMapFallback(container: HTMLElement, options: OfficeMapOptions): void {
  container.replaceChildren();

  const wrap = document.createElement('div');
  wrap.className = 'office-map-fallback';

  const kicker = document.createElement('p');
  kicker.className = 'kicker kicker-mint';
  kicker.textContent = options.lang === 'ur' ? 'ڈسٹرکٹ کورٹس · منڈی بہاؤالدین' : 'District Courts · Mandi Bahauddin';

  const heading = document.createElement('p');
  heading.className = 'headline-lg';
  heading.textContent = options.title;

  const addr = document.createElement('p');
  addr.className = 'body-md text-muted-dark';
  addr.textContent = options.address;

  const coords = document.createElement('p');
  coords.className = 'font-mono label-sm tabular text-muted-dark';
  coords.dir = 'ltr';
  coords.textContent = options.coordinatesLabel;

  const btn = document.createElement('a');
  btn.className = 'btn btn-mint btn-mint-alt';
  btn.href = options.directionsHref;
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.textContent = options.directionsLabel;

  wrap.append(kicker, heading, addr, coords, btn);
  container.appendChild(wrap);
}

function buildInfoWindowContent(options: OfficeMapOptions): HTMLElement {
  const card = document.createElement('div');
  card.className = 'office-info-window';
  card.dir = options.lang === 'ur' ? 'rtl' : 'ltr';

  const title = document.createElement('strong');
  title.className = 'office-info-title';
  title.textContent = options.title;

  const address = document.createElement('p');
  address.className = 'office-info-text';
  address.textContent = options.address;

  const hours = document.createElement('p');
  hours.className = 'office-info-hours';
  hours.textContent = options.hours;

  const link = document.createElement('a');
  link.className = 'office-info-link';
  link.href = options.directionsHref;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = options.directionsLabel;

  card.append(title, address, hours, link);
  return card;
}

async function mountOfficeMap(container: HTMLElement | null, options: OfficeMapOptions): Promise<void> {
  if (!container) return;

  const apiKey = getApiKey();
  if (!apiKey) {
    renderMapFallback(container, options);
    return;
  }

  try {
    await ensureMapsBootstrap(apiKey, options.lang);
    const importLibrary = gmpWindow.google?.maps?.importLibrary;
    if (typeof importLibrary !== 'function') {
      renderMapFallback(container, options);
      return;
    }

    const mapsLib = await importLibrary('maps');
    const markerLib = await importLibrary('marker');

    // Guard against container unmount during async script load
    if (!container.isConnected) return;

    const MapCtor = mapsLib.Map as new (el: HTMLElement, opts: Record<string, unknown>) => {
      addListener?: (event: string, cb: () => void) => void;
    };
    const InfoWindowCtor = mapsLib.InfoWindow as new (opts: Record<string, unknown>) => {
      open: (opts: Record<string, unknown>) => void;
    };
    const AdvancedMarkerCtor = markerLib.AdvancedMarkerElement as new (opts: Record<string, unknown>) => {
      addEventListener?: (event: string, cb: () => void) => void;
      addListener?: (event: string, cb: () => void) => void;
    };

    const position = { lat: options.lat, lng: options.lng };

    container.replaceChildren();

    const map = new MapCtor(container, {
      center: position,
      zoom: 16,
      mapId: 'DEMO_MAP_ID',
      gestureHandling: 'cooperative',
      mapTypeControl: true,
      streetViewControl: false,
      fullscreenControl: true,
      internalUsageAttributionIds: [MAPS_ATTRIBUTION_ID],
    });

    const marker = new AdvancedMarkerCtor({
      map,
      position,
      title: options.title,
    });

    const infoWindow = new InfoWindowCtor({
      content: buildInfoWindowContent(options),
      ariaLabel: options.title,
    });

    infoWindow.open({ anchor: marker, map });

    if (typeof marker.addListener === 'function') {
      marker.addListener('click', () => {
        infoWindow.open({ anchor: marker, map });
      });
    } else if (typeof marker.addEventListener === 'function') {
      marker.addEventListener('click', () => {
        infoWindow.open({ anchor: marker, map });
      });
    }
  } catch (err) {
    origConsoleError('[maps] Failed to initialize Google Map:', err);
    if (container.isConnected) {
      renderMapFallback(container, options);
    }
  }
}

gmpWindow.__alAsarMaps = {
  mountOfficeMap,
};
