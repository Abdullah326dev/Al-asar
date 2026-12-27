// Pure JS Scroll, Reveal, Parallax, Pinned Accordion & Spotlight Engine

let revealObserver = null;
let scrollCleanup = null;

export function teardownAnimations() {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }
  if (scrollCleanup) {
    scrollCleanup();
    scrollCleanup = null;
  }
}

function bindImageFallbacks(root) {
  root.querySelectorAll('img[data-fallback-alt]').forEach((img) => {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = '1';
    img.addEventListener(
      'error',
      () => {
        const parent = img.parentElement;
        if (!parent || img.getAttribute('aria-hidden') === 'true') {
          img.style.visibility = 'hidden';
          return;
        }
        const label = img.dataset.fallbackAlt || 'Al-Asar Law Firm';
        const fallback = document.createElement('div');
        fallback.className = 'safe-img-fallback';
        fallback.setAttribute('role', 'img');
        fallback.setAttribute('aria-label', label);
        fallback.innerHTML = `<svg viewBox="0 0 40 44" width="38" height="42" fill="none" aria-hidden="true">
          <path d="M4 4H36M6 9H34" stroke="currentColor" stroke-width="2.4"/>
          <path d="M10 13V39H5M16 13V34H22V13M28 13V34H33V13" stroke="currentColor" stroke-width="2.4"/>
          <path d="M16 37H35" stroke="#A9E5C9" stroke-width="2.6"/>
        </svg><span class="label-sm"></span>`;
        fallback.querySelector('span').textContent = label;
        img.replaceWith(fallback);
      },
      { once: true }
    );
  });
}

function bindSpotlights(root) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  root.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      card.style.setProperty('--spot-opacity', '1');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--spot-opacity', '0');
    });
  });
}

export function initPageAnimations(practiceItems, onActivePracticeChange) {
  teardownAnimations();
  const root = document.getElementById('main-content') || document;
  bindImageFallbacks(root);
  bindSpotlights(root);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(root.querySelectorAll('.reveal, .rule-draw'));

  if (reduced) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    // Immediate hero reveals after loader finishes
    root.querySelectorAll('.hero-enter .reveal').forEach((el) => {
      requestAnimationFrame(() => el.classList.add('is-visible'));
    });

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -12% 0px' }
    );

    reveals.forEach((el) => {
      if (!el.closest('.hero-enter')) {
        revealObserver.observe(el);
      }
    });
  }

  // Scroll-driven header, reading progress, hero/backdrop parallax, footer drift & pinned accordion
  const header = document.getElementById('site-header');
  const progressLine = document.getElementById('scroll-progress-hairline');
  const heroBg = document.querySelector('[data-parallax="hero"]');
  const heroCopy = document.querySelector('[data-parallax="hero-copy"]');
  const credsBg = document.querySelector('[data-parallax="creds"]');
  const footerWordmark = document.querySelector('[data-footer-wordmark]');
  const practiceTrack = document.getElementById('practice-areas');
  const practiceFill = document.getElementById('practice-progress-fill');
  const stepCounter = document.getElementById('practice-step-counter');
  const isRtl = document.documentElement.dir === 'rtl';

  let lastActiveIdx = 0;
  let ticking = false;

  const updateScrollEffects = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (header) header.classList.toggle('is-scrolled', scrollY > 24);
    if (progressLine) progressLine.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / docHeight))})`;

    if (reduced) return;

    const vh = window.innerHeight;

    // Hero parallax
    if (heroBg) {
      const p = Math.min(1, Math.max(0, scrollY / (vh * 0.9)));
      heroBg.style.transform = `translate3d(0, ${(p * 16).toFixed(2)}%, 0) scale(${(1.02 + p * 0.08).toFixed(3)})`;
      if (heroCopy) heroCopy.style.opacity = `${Math.max(0.3, 1 - p * 0.68).toFixed(3)}`;
    }

    // Credentials backdrop parallax
    if (credsBg && credsBg.parentElement) {
      const rect = credsBg.parentElement.getBoundingClientRect();
      const total = vh + rect.height;
      const p = Math.min(1, Math.max(0, (vh - rect.top) / total));
      credsBg.style.transform = `translate3d(0, ${(-8 + p * 16).toFixed(2)}%, 0) scale(1.08)`;
    }

    // Footer giant wordmark horizontal drift (pillar logo remains strictly upright)
    if (footerWordmark && footerWordmark.parentElement) {
      const rect = footerWordmark.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.8)));
      const xOffset = (isRtl ? -1 : 1) * (1 - p) * 28;
      footerWordmark.style.transform = `translate3d(${xOffset.toFixed(1)}px, 0, 0)`;
    }

    // Pinned scroll-driven Practice Areas accordion (desktop >= 1024px)
    if (practiceTrack && practiceItems && practiceItems.length > 0) {
      if (window.innerWidth >= 1024) {
        const rect = practiceTrack.getBoundingClientRect();
        const scrollable = Math.max(1, practiceTrack.offsetHeight - vh);
        const raw = -rect.top / scrollable;
        const clamped = Math.min(1, Math.max(0, raw));

        if (practiceFill) {
          practiceFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
        }

        const idx = Math.min(practiceItems.length - 1, Math.max(0, Math.floor(clamped * practiceItems.length)));
        if (idx !== lastActiveIdx && raw >= -0.05 && raw <= 1.05) {
          lastActiveIdx = idx;
          if (stepCounter) stepCounter.textContent = `0${idx + 1} / 0${practiceItems.length}`;
          onActivePracticeChange?.(practiceItems[idx].id, idx);
        }
      }
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollEffects();

  scrollCleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}
