// Pure JS Scroll, Reveal, Parallax & Pinned Accordion Engine
// Uses cached geometry measurements + unified smooth-scroll subscription
// to eliminate layout thrashing and redundant style writes during scrolling.

import { getSmoothScrollY, onSmoothScroll } from './smooth-scroll.js';
import { initChambersMotion } from './chambers-motion.js';

let revealObserver = null;
let scrollCleanup = null;
let chambersMotionCleanup = null;

export function teardownAnimations() {
  chambersMotionCleanup?.();
  chambersMotionCleanup = null;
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

export function initPageAnimations(
  practiceItems,
  onActivePracticeChange,
  faqCount = 0,
  onActiveFaqChange = null,
  teamCount = 0,
  onActiveTeamChange = null
) {
  teardownAnimations();
  const root = document.getElementById('main-content') || document;
  chambersMotionCleanup = initChambersMotion(root);
  bindImageFallbacks(root);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(root.querySelectorAll('.reveal, .rule-draw'));

  if (reduced) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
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
      { threshold: 0.08, rootMargin: '0px 0px -10% 0px' }
    );

    reveals.forEach((el) => {
      if (!el.closest('.hero-enter')) {
        revealObserver.observe(el);
      }
    });
  }

  const header = document.getElementById('site-header');
  const heroTrack = document.getElementById('home-hero');
  const heroFrame = document.getElementById('hero-media-frame');
  const heroFrameImg = heroFrame ? heroFrame.querySelector('img') : null;
  const heroCopyBlock = document.getElementById('hero-copy-block');
  const heroDotRing = document.getElementById('hero-dot-ring');
  const heroBg = !heroTrack ? document.querySelector('[data-parallax="hero"]') : null;
  const heroCopy = !heroTrack ? document.querySelector('[data-parallax="hero-copy"]') : null;
  const credsBg = document.querySelector('[data-parallax="creds"]');
  const footerWordmark = document.querySelector('[data-footer-wordmark]');
  const practiceTrack = document.getElementById('practice-areas');
  const practiceFill = document.getElementById('practice-progress-fill');
  const stepCounter = document.getElementById('practice-step-counter');
  const teamTrack = document.getElementById('chambers-team');
  const teamFill = document.getElementById('team-progress-fill');
  const teamCounter = document.getElementById('team-step-counter');
  const faqTrack = document.getElementById('common-questions');
  const faqFill = document.getElementById('faq-progress-fill');
  const faqCounter = document.getElementById('faq-step-counter');
  const isRtl = document.documentElement.dir === 'rtl';

  // Cached layout geometry so scroll frames never trigger forced synchronous reflows
  const metrics = {
    vh: window.innerHeight,
    vw: window.innerWidth,
    credsTop: 0,
    credsHeight: 0,
    footerTop: 0,
    practiceTop: 0,
    practiceScrollable: 1,
    teamTop: 0,
    teamScrollable: 1,
    faqTop: 0,
    faqScrollable: 1,
  };

  const measureMetrics = () => {
    const scrollY = window.scrollY;
    metrics.vh = window.innerHeight;
    metrics.vw = window.innerWidth;

    if (credsBg && credsBg.parentElement) {
      const r = credsBg.parentElement.getBoundingClientRect();
      metrics.credsTop = r.top + scrollY;
      metrics.credsHeight = r.height;
    }
    if (footerWordmark && footerWordmark.parentElement) {
      const r = footerWordmark.parentElement.getBoundingClientRect();
      metrics.footerTop = r.top + scrollY;
    }
    if (practiceTrack) {
      const r = practiceTrack.getBoundingClientRect();
      metrics.practiceTop = r.top + scrollY;
      metrics.practiceScrollable = Math.max(1, r.height - metrics.vh);
    }
    if (teamTrack) {
      const r = teamTrack.getBoundingClientRect();
      metrics.teamTop = r.top + scrollY;
      metrics.teamScrollable = Math.max(1, r.height - metrics.vh);
    }
    if (faqTrack) {
      const r = faqTrack.getBoundingClientRect();
      metrics.faqTop = r.top + scrollY;
      metrics.faqScrollable = Math.max(1, r.height - metrics.vh);
    }
  };

  // Deduplication caches to skip redundant style writes
  let lastClip = '';
  let lastWillChange = '';
  let lastHeroImgT = '';
  let lastHeroCopyT = '';
  let lastDotOp = '';
  let lastHeroBgT = '';
  let lastHeroCopyOp = '';
  let lastCredsT = '';
  let lastFooterT = '';
  let lastPracticeScale = '';
  let lastTeamScale = '';
  let lastFaqScale = '';
  let lastHeaderHidden = false;
  let lastHeaderScrolled = false;

  let lastActiveIdx = 0;
  let lastActiveTeamIdx = 0;
  let lastActiveFaqIdx = 0;
  let lastScrollY = getSmoothScrollY();

  const updateScrollEffects = (scrollYInput) => {
    const scrollY = typeof scrollYInput === 'number' ? scrollYInput : getSmoothScrollY();

    if (header) {
      const scrolled = scrollY > 24;
      if (scrolled !== lastHeaderScrolled) {
        lastHeaderScrolled = scrolled;
        header.classList.toggle('is-scrolled', scrolled);
      }

      const menuOpen =
        document.body.classList.contains('is-locked') ||
        Boolean(document.getElementById('lang-menu')?.classList.contains('is-open'));
      const delta = scrollY - lastScrollY;
      let nextHidden = lastHeaderHidden;
      if (scrollY <= 60 || menuOpen) {
        nextHidden = false;
      } else if (delta > 4 && scrollY > 80) {
        nextHidden = true;
      } else if (delta < -4) {
        nextHidden = false;
      }
      if (nextHidden !== lastHeaderHidden) {
        lastHeaderHidden = nextHidden;
        header.classList.toggle('is-hidden', nextHidden);
      }
    }
    lastScrollY = scrollY;

    if (reduced) {
      if (heroFrame && lastClip !== 'none') {
        lastClip = 'none';
        heroFrame.style.clipPath = 'none';
        heroFrame.style.willChange = 'auto';
      }
      if (heroDotRing && lastDotOp !== '0') {
        lastDotOp = '0';
        heroDotRing.style.opacity = '0';
      }
      return;
    }

    const { vh, vw } = metrics;

    // Home hero: tiny dot portal below the buttons expands to full-screen pinned banner on scroll
    if (heroTrack && heroFrame) {
      if (vw >= 1024) {
        const expandDist = Math.max(1, vh * 0.95);
        const raw = Math.min(1, Math.max(0, scrollY / expandDist));
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;

        if (raw >= 0.96) {
          if (lastClip !== 'none') {
            lastClip = 'none';
            heroFrame.style.clipPath = 'none';
          }
          if (lastWillChange !== 'auto') {
            lastWillChange = 'auto';
            heroFrame.style.willChange = 'auto';
          }
        } else {
          const maxRadius = Math.ceil(Math.hypot(vw, vh) * 0.65);
          const radius = (24 + (maxRadius - 24) * eased).toFixed(1);
          const centerY = (70 - 20 * eased).toFixed(2);
          const nextClip = `circle(${radius}px at 50% ${centerY}%)`;
          if (nextClip !== lastClip) {
            lastClip = nextClip;
            heroFrame.style.clipPath = nextClip;
          }
          if (lastWillChange !== 'clip-path') {
            lastWillChange = 'clip-path';
            heroFrame.style.willChange = 'clip-path';
          }
        }

        if (heroFrameImg) {
          const nextT = `scale3d(${(1.18 - 0.18 * eased).toFixed(4)}, ${(1.18 - 0.18 * eased).toFixed(4)}, 1)`;
          if (nextT !== lastHeroImgT) {
            lastHeroImgT = nextT;
            heroFrameImg.style.transform = nextT;
          }
        }

        if (heroDotRing) {
          const nextOp = raw >= 0.25 ? '0' : `${Math.max(0, 1 - raw * 4).toFixed(3)}`;
          if (nextOp !== lastDotOp) {
            lastDotOp = nextOp;
            heroDotRing.style.opacity = nextOp;
          }
        }

        if (heroCopyBlock) {
          const yShift = (eased * Math.min(90, vh * 0.12)).toFixed(2);
          const nextCopyT = `translate3d(0, ${yShift}px, 0)`;
          if (nextCopyT !== lastHeroCopyT) {
            lastHeroCopyT = nextCopyT;
            heroCopyBlock.style.transform = nextCopyT;
          }
        }
      } else {
        if (lastClip !== '') {
          lastClip = '';
          heroFrame.style.clipPath = '';
        }
        if (lastWillChange !== '') {
          lastWillChange = '';
          heroFrame.style.willChange = '';
        }
        if (heroFrameImg && lastHeroImgT !== '') {
          lastHeroImgT = '';
          heroFrameImg.style.transform = '';
        }
        if (heroDotRing && lastDotOp !== '') {
          lastDotOp = '';
          heroDotRing.style.opacity = '';
        }
        if (heroCopyBlock && lastHeroCopyT !== '') {
          lastHeroCopyT = '';
          heroCopyBlock.style.transform = '';
        }
      }
    }

    // Inner-page hero parallax (non-Home routes, desktop >= 1024px only)
    if (heroBg) {
      if (vw >= 1024) {
        const p = Math.min(1, Math.max(0, scrollY / (vh * 0.9)));
        const nextT = `translate3d(0, ${(p * 16).toFixed(2)}%, 0) scale(${(1.02 + p * 0.08).toFixed(4)})`;
        if (nextT !== lastHeroBgT) {
          lastHeroBgT = nextT;
          heroBg.style.transform = nextT;
        }
        if (heroCopy) {
          const nextOp = `${Math.max(0.3, 1 - p * 0.68).toFixed(3)}`;
          if (nextOp !== lastHeroCopyOp) {
            lastHeroCopyOp = nextOp;
            heroCopy.style.opacity = nextOp;
          }
        }
      } else {
        if (lastHeroBgT !== '') {
          lastHeroBgT = '';
          heroBg.style.transform = '';
        }
        if (heroCopy && lastHeroCopyOp !== '') {
          lastHeroCopyOp = '';
          heroCopy.style.opacity = '';
        }
      }
    }

    // Credentials backdrop parallax (using cached top/height)
    if (credsBg && credsBg.parentElement) {
      const top = metrics.credsTop - scrollY;
      const total = vh + metrics.credsHeight;
      if (top < vh + 200 && top + metrics.credsHeight > -200) {
        const p = Math.min(1, Math.max(0, (vh - top) / Math.max(1, total)));
        const nextT = `translate3d(0, ${(-8 + p * 16).toFixed(2)}%, 0) scale(1.08)`;
        if (nextT !== lastCredsT) {
          lastCredsT = nextT;
          credsBg.style.transform = nextT;
        }
      }
    }

    // Footer giant wordmark horizontal drift (pillar logo remains strictly upright)
    if (footerWordmark && footerWordmark.parentElement) {
      const top = metrics.footerTop - scrollY;
      if (top < vh + 240) {
        const p = Math.min(1, Math.max(0, (vh - top) / Math.max(1, vh * 0.8)));
        const xOffset = (isRtl ? -1 : 1) * (1 - p) * 28;
        const nextT = `translate3d(${xOffset.toFixed(2)}px, 0, 0)`;
        if (nextT !== lastFooterT) {
          lastFooterT = nextT;
          footerWordmark.style.transform = nextT;
        }
      }
    }

    // Pinned scroll-driven Practice Areas accordion (desktop >= 1024px)
    if (practiceTrack?.dataset.scrollDriven === 'true' && practiceItems && practiceItems.length > 0 && window.matchMedia('(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)').matches) {
      const rectTop = metrics.practiceTop - scrollY;
      const raw = -rectTop / metrics.practiceScrollable;
      const clamped = Math.min(1, Math.max(0, raw));

      if (practiceFill) {
        const nextScale = `scaleX(${clamped.toFixed(4)})`;
        if (nextScale !== lastPracticeScale) {
          lastPracticeScale = nextScale;
          practiceFill.style.transform = nextScale;
        }
      }

      const idx = Math.min(practiceItems.length - 1, Math.max(0, Math.floor(clamped * practiceItems.length)));
      if (idx !== lastActiveIdx && raw >= -0.05 && raw <= 1.05) {
        lastActiveIdx = idx;
        if (stepCounter) stepCounter.textContent = `0${idx + 1} / 0${practiceItems.length}`;
        onActivePracticeChange?.(practiceItems[idx].id, idx);
      }
    }

    // Pinned scroll-driven Chambers Team roll-call spotlight (desktop >= 1024px)
    if (teamTrack && teamCount > 0 && vw >= 1024) {
      const rectTop = metrics.teamTop - scrollY;
      const raw = -rectTop / metrics.teamScrollable;
      const clamped = Math.min(1, Math.max(0, raw));

      if (teamFill) {
        const nextScale = `scaleX(${clamped.toFixed(4)})`;
        if (nextScale !== lastTeamScale) {
          lastTeamScale = nextScale;
          teamFill.style.transform = nextScale;
        }
      }

      const idx = Math.min(teamCount - 1, Math.max(0, Math.floor(clamped * teamCount)));
      if (idx !== lastActiveTeamIdx && raw >= -0.05 && raw <= 1.05) {
        lastActiveTeamIdx = idx;
        if (teamCounter) teamCounter.textContent = `0${idx + 1} / 0${teamCount}`;
        onActiveTeamChange?.(idx);
      }
    }

    // Pinned scroll-driven Common Questions (FAQ) accordion (desktop >= 1024px)
    if (faqTrack && faqCount > 0 && vw >= 1024) {
      const rectTop = metrics.faqTop - scrollY;
      const raw = -rectTop / metrics.faqScrollable;
      const clamped = Math.min(1, Math.max(0, raw));

      if (faqFill) {
        const nextScale = `scaleX(${clamped.toFixed(4)})`;
        if (nextScale !== lastFaqScale) {
          lastFaqScale = nextScale;
          faqFill.style.transform = nextScale;
        }
      }

      const idx = Math.min(faqCount - 1, Math.max(0, Math.floor(clamped * faqCount)));
      if (idx !== lastActiveFaqIdx && raw >= -0.05 && raw <= 1.05) {
        lastActiveFaqIdx = idx;
        if (faqCounter) faqCounter.textContent = `0${idx + 1} / 0${faqCount}`;
        onActiveFaqChange?.(idx);
      }
    }
  };

  let resizeObserver = null;
  const onResize = () => {
    measureMetrics();
    updateScrollEffects(getSmoothScrollY());
  };

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(measureMetrics);
    resizeObserver.observe(document.body);
  }

  measureMetrics();
  updateScrollEffects(getSmoothScrollY());

  const unsubscribeScroll = onSmoothScroll(updateScrollEffects);
  window.addEventListener('resize', onResize, { passive: true });

  scrollCleanup = () => {
    unsubscribeScroll();
    window.removeEventListener('resize', onResize);
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
  };
}
