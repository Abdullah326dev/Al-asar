import { initPageAnimations } from './animations.js';
import { initSmoothScroll, instantScrollTo, smoothScrollTo } from './smooth-scroll.js';
import {
  FIRM_CONTACT,
  HOME_FAQS,
  INSIGHT_ARTICLES,
  LEGAL_NOTICES,
  MATTER_PREP_DATA,
  PRACTICE_ACCORDION_ITEMS,
  TEAM_ROSTER,
  VALID_ROUTES,
} from './data.js';
import { escapeHtml, ICONS } from './icons.js';
import { initPageLoader, localizeLoader, triggerRouteLoader } from './loader.js';
import { applySeoHead, buildRoutePath } from './seo.js';
import {
  renderAboutPage,
  renderContactPage,
  renderCredentialsPage,
  renderExpertisePage,
  renderFooter,
  renderHeader,
  renderHomePage,
  renderInsightsPage,
  renderModal,
  renderSideDrawer,
  renderTeamPage,
} from './views.js';

function parseLocation() {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/ur' || path.startsWith('/ur/')) {
    const sub = path.slice(3).replace(/^\/+/, '');
    return { route: VALID_ROUTES.includes(sub) ? sub : 'home', langFromUrl: 'ur' };
  }
  if (path === '/en' || path.startsWith('/en/')) {
    const sub = path.slice(3).replace(/^\/+/, '');
    return { route: VALID_ROUTES.includes(sub) ? sub : 'home', langFromUrl: 'en' };
  }
  const hash = window.location.hash.replace(/^#\/?/, '').split('#')[0].split('?')[0].toLowerCase();
  if (hash === 'ur' || hash === 'urdu' || hash === 'home-ur') {
    return { route: 'home', langFromUrl: 'ur' };
  }
  if (VALID_ROUTES.includes(hash)) {
    return { route: hash, langFromUrl: null };
  }
  return { route: 'home', langFromUrl: null };
}

const initial = parseLocation();
const state = {
  route: initial.route,
  // Default language is Urdu (ur-PK RTL) unless URL explicitly starts with /en or user chose EN previously
  lang: (() => {
    if (initial.langFromUrl) return initial.langFromUrl;
    try {
      const saved = localStorage.getItem('al_asar_lang');
      if (saved === 'en' || saved === 'ur') return saved;
    } catch {
      // Restricted storage: fall back to Urdu
    }
    return 'ur';
  })(),
  langMenuOpen: false,
  drawerOpen: false,
  activePracticeId: PRACTICE_ACCORDION_ITEMS[0].id,
  activeTeamIdx: 0,
  activeFaqIdx: 0,
  insightFilter: 'all',
  selectedMatter: 'civil',
  activeArticle: null,
};

let lastFocusedElement = null;

function setShellInert(inert) {
  const shell = document.getElementById('app-shell');
  if (shell) shell.inert = inert;
}

function restoreOverlayFocus(backdrop) {
  if (backdrop) backdrop.inert = true;
  setShellInert(false);
  document.body.classList.remove('is-locked');
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
  lastFocusedElement = null;
}

function trapDialogFocus(event) {
  const dialog = document.querySelector('#preview-modal-backdrop.is-open, #side-drawer-backdrop.is-open');
  if (!dialog) return;
  const items = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter((item) => item.getClientRects().length && !item.closest('[inert]'));
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

function setAccordionActive(itemId, idx) {
  state.activePracticeId = itemId;
  const rows = document.querySelectorAll('[data-practice-row]');
  rows.forEach((row) => {
    const isOpen = row.dataset.practiceRow === itemId;
    row.classList.toggle('is-open', isOpen);
    const btn = row.querySelector('[data-practice-toggle]');
    const icon = row.querySelector('.accordion-icon');
    const panel = row.querySelector('.accordion-panel');
    if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (icon) icon.textContent = isOpen ? '−' : '+';
    if (panel) panel.inert = !isOpen;
  });
  const counter = document.getElementById('practice-step-counter');
  if (counter && typeof idx === 'number') {
    counter.textContent = `0${idx + 1} / 0${PRACTICE_ACCORDION_ITEMS.length}`;
  }
}

function setFaqActive(activeIdx) {
  state.activeFaqIdx = activeIdx;
  const rows = document.querySelectorAll('[data-faq-row]');
  rows.forEach((row) => {
    const isOpen = Number(row.dataset.faqRow) === activeIdx;
    row.classList.toggle('is-open', isOpen);
    const btn = row.querySelector('[data-faq-toggle]');
    const icon = row.querySelector('.faq-toggle-icon');
    if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (icon) icon.textContent = isOpen ? '−' : '+';
  });
  const counter = document.getElementById('faq-step-counter');
  if (counter && activeIdx >= 0) {
    counter.textContent = `0${activeIdx + 1} / 0${HOME_FAQS.length}`;
  }
}

function setTeamActive(activeIdx) {
  state.activeTeamIdx = activeIdx;
  const rows = document.querySelectorAll('[data-team-row]');
  rows.forEach((row) => {
    const isActive = Number(row.dataset.teamRow) === activeIdx;
    row.classList.toggle('is-active', isActive);
  });
  const counter = document.getElementById('team-step-counter');
  if (counter && activeIdx >= 0) {
    counter.textContent = `0${activeIdx + 1} / 0${TEAM_ROSTER.length}`;
  }
}

function updateSkipLink() {
  const skip = document.getElementById('skip-link');
  if (skip) skip.textContent = state.lang === 'ur' ? 'مرکزی مواد پر جائیں' : 'Skip to main content';
}

function renderShell() {
  const headerEl = document.getElementById('site-header');
  const mainEl = document.getElementById('main-content');
  const footerEl = document.getElementById('site-footer');

  document.body.classList.toggle('theme-contact', state.route === 'contact');
  updateSkipLink();
  localizeLoader(state.lang);
  applySeoHead(state.route, state.lang, state.activeArticle);

  if (headerEl) headerEl.innerHTML = renderHeader(state.route, state.lang, state.langMenuOpen);
  if (footerEl) footerEl.innerHTML = renderFooter(state.lang);

  if (mainEl) {
    if (state.route === 'home') mainEl.innerHTML = renderHomePage(state.lang, state.activePracticeId);
    else if (state.route === 'about') mainEl.innerHTML = renderAboutPage(state.lang);
    else if (state.route === 'expertise') mainEl.innerHTML = renderExpertisePage(state.lang);
    else if (state.route === 'team') mainEl.innerHTML = renderTeamPage(state.lang);
    else if (state.route === 'credentials') mainEl.innerHTML = renderCredentialsPage(state.lang);
    else if (state.route === 'contact') mainEl.innerHTML = renderContactPage(state.selectedMatter, state.lang);
    if (state.route !== 'home') mainEl.firstElementChild?.classList.add('route-enter');
  }

  bindContactForm();
  if (state.route === 'contact') {
    const isUrdu = state.lang === 'ur';
    window.__alAsarMaps?.mountOfficeMap(document.getElementById('office-map'), {
      lat: FIRM_CONTACT.lat,
      lng: FIRM_CONTACT.lng,
      title: isUrdu ? 'العصر لاء فرم · آفس 396' : 'Al-Asar Law Firm · Office 396',
      address: isUrdu ? FIRM_CONTACT.addressUr : FIRM_CONTACT.addressEn,
      hours: isUrdu ? FIRM_CONTACT.hoursUr : FIRM_CONTACT.hoursEn,
      directionsHref: FIRM_CONTACT.mapsHref,
      directionsLabel: isUrdu ? 'نقشے پر راستہ دیکھیں' : 'Get directions',
      coordinatesLabel: FIRM_CONTACT.coordinates,
      lang: state.lang,
    });
  }
  initPageAnimations(
    state.route === 'home' ? PRACTICE_ACCORDION_ITEMS : [],
    (nextId, idx) => setAccordionActive(nextId, idx),
    state.route === 'home' ? HOME_FAQS.length : 0,
    (nextIdx) => setFaqActive(nextIdx),
    ['home', 'about', 'team'].includes(state.route) ? TEAM_ROSTER.length : 0,
    (nextIdx) => setTeamActive(nextIdx)
  );

  try {
    localStorage.setItem('al_asar_lang', state.lang);
  } catch {
    // Ignore restricted storage
  }
}

function navigate(nextRoute, anchorId = null) {
  if (!VALID_ROUTES.includes(nextRoute)) return;
  closeDrawer();
  closeModal();
  state.langMenuOpen = false;
  state.activeArticle = null;

  const isSameRoute = nextRoute === state.route;
  state.route = nextRoute;

  const nextPath = buildRoutePath(nextRoute, state.lang);
  if (window.location.pathname !== nextPath) {
    window.history.pushState({ route: nextRoute, lang: state.lang }, '', nextPath);
  }

  if (isSameRoute && anchorId) {
    const target = document.getElementById(anchorId);
    if (target) smoothScrollTo(target);
    return;
  }

  triggerRouteLoader(() => {
    renderShell();
    const main = document.getElementById('main-content');
    main?.focus({ preventScroll: true });
    if (anchorId) {
      window.setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) smoothScrollTo(target);
      }, 120);
    } else {
      instantScrollTo(0);
    }
  }, state.lang);
}

function changeLanguage(nextLang) {
  if (nextLang !== 'en' && nextLang !== 'ur') return;
  state.lang = nextLang;
  state.langMenuOpen = false;
  const nextPath = buildRoutePath(state.route, nextLang);
  if (window.location.pathname !== nextPath) {
    window.history.pushState({ route: state.route, lang: nextLang }, '', nextPath);
  }
  triggerRouteLoader(() => {
    renderShell();
    document.getElementById('lang-toggle-btn')?.focus({ preventScroll: true });
  }, state.lang);
}

function openDrawer() {
  lastFocusedElement = document.activeElement;
  state.drawerOpen = true;
  const root = document.getElementById('side-drawer-root');
  if (!root) return;
  root.innerHTML = renderSideDrawer(state.route, state.lang);
  setShellInert(true);
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => {
    const bd = document.getElementById('side-drawer-backdrop');
    if (bd) bd.classList.add('is-open');
    document.getElementById('close-menu-btn')?.focus();
  });
}

function closeDrawer() {
  if (!state.drawerOpen) return;
  state.drawerOpen = false;
  const bd = document.getElementById('side-drawer-backdrop');
  if (bd) bd.classList.remove('is-open');
  restoreOverlayFocus(bd);
  window.setTimeout(() => {
    const root = document.getElementById('side-drawer-root');
    if (root && bd?.parentElement === root && !state.drawerOpen) bd.remove();
  }, 260);
}

function openModal(config, article = null) {
  lastFocusedElement = document.activeElement;
  state.activeArticle = article;
  applySeoHead(state.route, state.lang, article);
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = renderModal(config, state.lang);
  setShellInert(true);
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => {
    const bd = document.getElementById('preview-modal-backdrop');
    if (bd) bd.classList.add('is-open');
    document.getElementById('close-modal-btn')?.focus();
  });
}

function closeModal() {
  const root = document.getElementById('modal-root');
  const bd = document.getElementById('preview-modal-backdrop');
  if (!bd || !root) return;
  bd.classList.remove('is-open');
  restoreOverlayFocus(bd);
  state.activeArticle = null;
  applySeoHead(state.route, state.lang, null);
  window.setTimeout(() => {
    if (bd.parentElement === root) bd.remove();
  }, 240);
}

function buildWhatsappMessage() {
  const isUrdu = state.lang === 'ur';
  const prep = MATTER_PREP_DATA[state.selectedMatter];
  const label = isUrdu ? prep?.buttonLabelUr || 'قانونی معاملہ' : prep?.buttonLabel || 'Legal Matter';
  const name = (document.getElementById('full-name')?.value || '').trim();
  const phone = (document.getElementById('phone')?.value || '').trim();
  const message = (document.getElementById('enquiry')?.value || '').trim();

  if (isUrdu) {
    const lines = ['السلام علیکم العصر لاء فرم،'];
    lines.push(`شعبہ: ${label}`);
    if (name) lines.push(`نام: ${name}`);
    if (phone) lines.push(`فون نمبر: ${phone}`);
    if (message) {
      lines.push('');
      lines.push(`پیغام: ${message}`);
    } else {
      lines.push('');
      lines.push('میں عمومی قانونی مشاورت کا وقت لینا چاہتا/چاہتی ہوں۔');
    }
    return lines.join('\n');
  }

  const lines = ['Assalam-o-Alaikum Al-Asar Law Firm,'];
  lines.push(`Category: ${label}`);
  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (message) {
    lines.push('');
    lines.push(`Message: ${message}`);
  } else {
    lines.push('');
    lines.push('I would like to arrange a general consultation.');
  }
  return lines.join('\n');
}

function updateWhatsappHref() {
  const btn = document.getElementById('contact-whatsapp-btn');
  if (!btn) return;
  const msg = buildWhatsappMessage();
  btn.href = `${FIRM_CONTACT.whatsappHref}?text=${encodeURIComponent(msg)}`;
}

function validateContactForm() {
  const feedback = document.getElementById('form-feedback');
  const name = (document.getElementById('full-name')?.value || '').trim();
  const phone = (document.getElementById('phone')?.value || '').trim();
  const message = (document.getElementById('enquiry')?.value || '').trim();
  const isUrdu = state.lang === 'ur';

  const showError = (text) => {
    if (feedback) {
      feedback.innerHTML = `<p class="form-error" role="alert" aria-live="assertive">${escapeHtml(text)}</p>`;
    }
    return false;
  };

  if (name.length < 2) {
    return showError(
      isUrdu ? 'براہ کرم اپنا نام درج کریں (کم از کم 2 حروف)۔' : 'Please enter your name (at least 2 characters).'
    );
  }
  if (!/^\+?\d{10,15}$/.test(phone.replace(/[\s\-()]/g, ''))) {
    return showError(
      isUrdu
        ? 'براہ کرم درست فون نمبر درج کریں (مثلاً 03187164200)۔'
        : 'Please enter a valid phone number (e.g., 03187164200).'
    );
  }
  if (message.length < 10) {
    return showError(
      isUrdu
        ? 'براہ کرم مختصر عمومی پیغام درج کریں (کم از کم 10 حروف)۔ خفیہ تفصیلات شامل نہ کریں۔'
        : 'Please share a brief general message (at least 10 characters). Avoid confidential details.'
    );
  }
  return true;
}

function bindContactForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const messageInput = document.getElementById('enquiry');
  const charCount = document.getElementById('char-count');
  const nameInput = document.getElementById('full-name');
  const phoneInput = document.getElementById('phone');
  const whatsappBtn = document.getElementById('contact-whatsapp-btn');
  const feedback = document.getElementById('form-feedback');

  const syncForm = () => {
    if (charCount && messageInput) charCount.textContent = `${messageInput.value.length}/1000`;
    updateWhatsappHref();
  };

  nameInput?.addEventListener('input', syncForm);
  phoneInput?.addEventListener('input', syncForm);
  messageInput?.addEventListener('input', syncForm);
  syncForm();

  whatsappBtn?.addEventListener('click', (e) => {
    syncForm();
    if (!validateContactForm()) {
      e.preventDefault();
      return;
    }
    const isUrdu = state.lang === 'ur';
    if (feedback) {
      feedback.innerHTML = `<div class="form-success" role="status" aria-live="polite">
        <p class="body-md" style="font-weight:600;">${escapeHtml(
          isUrdu
            ? 'آپ کی تمام تفصیلات کے ساتھ واٹس ایپ کھل رہا ہے۔ وہاں صرف Send دبائیں۔'
            : 'Opening WhatsApp with your details attached. Press Send inside WhatsApp to complete.'
        )}</p>
      </div>`;
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    whatsappBtn?.click();
  });
}

// Global Delegated Event Handling
document.addEventListener('click', (e) => {
  const target = e.target;

  // Language dropdown toggle
  if (target.closest('#lang-toggle-btn')) {
    state.langMenuOpen = !state.langMenuOpen;
    const btn = document.getElementById('lang-toggle-btn');
    const menu = document.getElementById('lang-menu');
    if (btn) btn.setAttribute('aria-expanded', state.langMenuOpen ? 'true' : 'false');
    if (menu) menu.classList.toggle('is-open', state.langMenuOpen);
    if (state.langMenuOpen) menu?.querySelector('.is-selected')?.focus();
    return;
  }

  // Close language dropdown on outside click
  if (state.langMenuOpen && !target.closest('#lang-dropdown')) {
    state.langMenuOpen = false;
    document.getElementById('lang-toggle-btn')?.setAttribute('aria-expanded', 'false');
    document.getElementById('lang-menu')?.classList.remove('is-open');
  }

  // Language selection
  const langBtn = target.closest('[data-lang]');
  if (langBtn) {
    e.preventDefault();
    if (langBtn.hasAttribute('data-close-drawer')) closeDrawer();
    changeLanguage(langBtn.dataset.lang);
    return;
  }

  // Drawer open / close
  if (target.closest('#open-menu-btn')) {
    openDrawer();
    return;
  }
  if (target.closest('#close-menu-btn') || target.id === 'side-drawer-backdrop') {
    closeDrawer();
    return;
  }

  // Modal close
  if (target.closest('#close-modal-btn') || target.id === 'preview-modal-backdrop') {
    closeModal();
    return;
  }

  // Back to top
  if (target.closest('#back-to-top-btn')) {
    smoothScrollTo(0);
    return;
  }

  // Smooth anchor scroll
  const scrollLink = target.closest('[data-scroll]');
  if (scrollLink && !scrollLink.hasAttribute('data-nav')) {
    e.preventDefault();
    const sel = scrollLink.dataset.scroll;
    const el = sel ? document.querySelector(sel) : null;
    if (el) smoothScrollTo(el);
    return;
  }

  // Practice accordion toggle
  const accBtn = target.closest('[data-practice-toggle]');
  if (accBtn) {
    const id = accBtn.dataset.practiceToggle;
    const idx = Number(accBtn.dataset.practiceIdx || 0);
    const track = document.getElementById('practice-areas');
    if (window.matchMedia('(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)').matches && track) {
      const top = window.scrollY + track.getBoundingClientRect().top;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.5) / PRACTICE_ACCORDION_ITEMS.length;
      setAccordionActive(id, idx);
      smoothScrollTo(top + targetProgress * scrollable);
    } else {
      const next = state.activePracticeId === id ? '' : id;
      setAccordionActive(next, idx);
    }
    return;
  }

  // Common Questions (FAQ) accordion toggle — exclusive open/close
  const faqBtn = target.closest('[data-faq-toggle]');
  if (faqBtn) {
    const idx = Number(faqBtn.dataset.faqToggle);
    const track = document.getElementById('common-questions');
    if (window.innerWidth >= 1024 && track) {
      const top = window.scrollY + track.getBoundingClientRect().top;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.5) / HOME_FAQS.length;
      setFaqActive(idx);
      smoothScrollTo(top + targetProgress * scrollable);
    } else {
      const next = state.activeFaqIdx === idx ? -1 : idx;
      setFaqActive(next);
    }
    return;
  }

  // Chambers Team pinned row click -> smoothly highlight & glide to member position
  const teamRow = target.closest('[data-team-row]');
  if (teamRow) {
    const idx = Number(teamRow.dataset.teamRow);
    const track = document.getElementById('chambers-team');
    setTeamActive(idx);
    if (window.innerWidth >= 1024 && track) {
      const top = window.scrollY + track.getBoundingClientRect().top;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.5) / TEAM_ROSTER.length;
      smoothScrollTo(top + targetProgress * scrollable);
    }
    return;
  }

  // Insights filter
  const filterBtn = target.closest('[data-insight-filter]');
  if (filterBtn) {
    state.insightFilter = filterBtn.dataset.insightFilter || 'all';
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.innerHTML = renderInsightsPage(state.lang, state.insightFilter);
      initPageAnimations([], null);
    }
    return;
  }

  // Contact matter category switch
  const matterBtn = target.closest('[data-matter-key]');
  if (matterBtn) {
    const key = matterBtn.dataset.matterKey;
    if (MATTER_PREP_DATA[key]) {
      state.selectedMatter = key;
      document.querySelectorAll('[data-matter-key]').forEach((b) => {
        const active = b.dataset.matterKey === key;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const isUrdu = state.lang === 'ur';
      const prep = MATTER_PREP_DATA[key];
      const badgeEl = document.getElementById('prep-badge');
      const sumEl = document.getElementById('prep-summary');
      const listEl = document.getElementById('prep-list');
      if (badgeEl) badgeEl.textContent = isUrdu ? prep.badgeUr : prep.badge;
      if (sumEl) sumEl.textContent = isUrdu ? prep.summaryUr : prep.summary;
      if (listEl) {
        const items = isUrdu ? prep.itemsUr : prep.items;
        listEl.innerHTML = items.map((it) => `<li>${ICONS.check}<span>${escapeHtml(it)}</span></li>`).join('');
      }
      updateWhatsappHref();
    }
    return;
  }

  // Legal notice modals
  const legalBtn = target.closest('[data-legal]');
  if (legalBtn) {
    const notice = LEGAL_NOTICES[legalBtn.dataset.legal];
    if (notice) {
      const isUrdu = state.lang === 'ur';
      openModal({
        kicker: isUrdu ? 'دستاویز کا جائزہ' : 'Document Preview',
        title: isUrdu ? notice.titleUr : notice.titleEn,
        body: isUrdu ? notice.bodyUr : notice.bodyEn,
        showContactAction: false,
      });
    }
    return;
  }

  // Article modal
  const articleBtn = target.closest('[data-article-id]');
  if (articleBtn) {
    const article = INSIGHT_ARTICLES.find((a) => a.id === articleBtn.dataset.articleId);
    if (article) {
      const isUrdu = state.lang === 'ur';
      openModal(
        {
          kicker: isUrdu ? article.modalCategoryUr : article.modalCategory,
          title: isUrdu ? article.titleUr : article.title,
          body: isUrdu ? article.bodyUr : article.body,
          showContactAction: true,
        },
        article
      );
    }
    return;
  }

  // Generic modal buttons
  const modalBtn = target.closest('[data-modal-title]');
  if (modalBtn) {
    openModal({
      kicker: modalBtn.dataset.modalKicker || 'Document Preview',
      title: modalBtn.dataset.modalTitle,
      body: modalBtn.dataset.modalBody || '',
      showContactAction: false,
    });
    return;
  }

  // Click-to-copy contact feedback
  const copyBtn = target.closest('[data-copy]');
  if (copyBtn) {
    const val = copyBtn.dataset.copy;
    const key = copyBtn.dataset.copyTarget;
    navigator.clipboard?.writeText(val).then(() => {
      const badge = document.querySelector(`[data-copied-badge="${key}"]`);
      if (badge) {
        badge.classList.remove('sr-only');
        window.setTimeout(() => badge.classList.add('sr-only'), 1800);
      }
    }).catch(() => {});
    return;
  }

  // Client-side SPA navigation
  const navEl = target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    navigate(navEl.dataset.nav, navEl.dataset.anchor || null);
  }
});

// Keyboard support for card buttons and Escape dismissal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') trapDialogFocus(e);
  if (state.langMenuOpen && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
    const options = [...document.querySelectorAll('#lang-menu [role="menuitem"]')];
    const index = options.indexOf(document.activeElement);
    if (options.length) {
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? options.length - 1
        : (index + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
      options[next].focus();
    }
  }
  if (e.key === 'Escape') {
    if (state.drawerOpen) closeDrawer();
    if (document.getElementById('preview-modal-backdrop')) closeModal();
    if (state.langMenuOpen) {
      state.langMenuOpen = false;
      document.getElementById('lang-toggle-btn')?.setAttribute('aria-expanded', 'false');
      document.getElementById('lang-menu')?.classList.remove('is-open');
      document.getElementById('lang-toggle-btn')?.focus();
    }
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-nav]')) {
    e.preventDefault();
    navigate(e.target.dataset.nav, e.target.dataset.anchor || null);
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-article-id], [role="button"][data-team-row]')) {
    e.preventDefault();
    e.target.click();
  }
});

document.addEventListener('focusout', (event) => {
  if (state.langMenuOpen && !event.relatedTarget?.closest?.('#lang-dropdown')) {
    state.langMenuOpen = false;
    document.getElementById('lang-toggle-btn')?.setAttribute('aria-expanded', 'false');
    document.getElementById('lang-menu')?.classList.remove('is-open');
  }
});

window.addEventListener('popstate', () => {
  const parsed = parseLocation();
  state.route = parsed.route;
  if (parsed.langFromUrl) state.lang = parsed.langFromUrl;
  state.activeArticle = null;
  renderShell();
  instantScrollTo(0);
});

// Initial Boot + Smooth Scroll + Branded Preloader
initSmoothScroll();
renderShell();
initPageLoader(state.lang, () => {
  document.querySelectorAll('.hero-enter .reveal').forEach((el) => el.classList.add('is-visible'));
});
