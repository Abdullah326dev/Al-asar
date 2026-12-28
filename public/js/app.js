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
  submittingEnquiry: false,
};

let lastFocusedElement = null;

function setAccordionActive(itemId, idx) {
  state.activePracticeId = itemId;
  const rows = document.querySelectorAll('[data-practice-row]');
  rows.forEach((row) => {
    const isOpen = row.dataset.practiceRow === itemId;
    row.classList.toggle('is-open', isOpen);
    const btn = row.querySelector('[data-practice-toggle]');
    const icon = row.querySelector('.accordion-icon');
    if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (icon) icon.textContent = isOpen ? '−' : '+';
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
  }

  bindContactForm();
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
    if (anchorId) {
      window.setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) smoothScrollTo(target);
      }, 120);
    } else {
      instantScrollTo(0);
    }
  });
}

function changeLanguage(nextLang) {
  if (nextLang !== 'en' && nextLang !== 'ur') return;
  state.lang = nextLang;
  state.langMenuOpen = false;
  const nextPath = buildRoutePath(state.route, nextLang);
  if (window.location.pathname !== nextPath) {
    window.history.pushState({ route: state.route, lang: nextLang }, '', nextPath);
  }
  triggerRouteLoader(() => renderShell());
}

function openDrawer() {
  lastFocusedElement = document.activeElement;
  state.drawerOpen = true;
  const root = document.getElementById('side-drawer-root');
  if (!root) return;
  root.innerHTML = renderSideDrawer(state.route, state.lang);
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
  document.body.classList.remove('is-locked');
  window.setTimeout(() => {
    const root = document.getElementById('side-drawer-root');
    if (root && !state.drawerOpen) root.innerHTML = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }, 260);
}

function openModal(config, article = null) {
  lastFocusedElement = document.activeElement;
  state.activeArticle = article;
  applySeoHead(state.route, state.lang, article);
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = renderModal(config, state.lang);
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
  document.body.classList.remove('is-locked');
  state.activeArticle = null;
  applySeoHead(state.route, state.lang, null);
  window.setTimeout(() => {
    if (root) root.innerHTML = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }, 240);
}

function updateWhatsappHref() {
  const btn = document.getElementById('contact-whatsapp-btn');
  const nameInput = document.getElementById('full-name');
  if (!btn) return;
  const isUrdu = state.lang === 'ur';
  const prep = MATTER_PREP_DATA[state.selectedMatter];
  const label = isUrdu ? prep?.buttonLabelUr || 'قانونی معاملہ' : prep?.buttonLabel || 'Legal Matter';
  const name = nameInput ? nameInput.value.trim() : '';
  const msg = isUrdu
    ? name
      ? `السلام علیکم الاثر لاء فرم، میرا نام ${name} ہے۔ میں ${label} سے متعلق عمومی مشاورت کا وقت لینا چاہتا/چاہتی ہوں۔`
      : `السلام علیکم الاثر لاء فرم، میں ${label} سے متعلق عمومی مشاورت کا وقت لینا چاہتا/چاہتی ہوں۔`
    : name
      ? `Assalam-o-Alaikum Al-Asar Law Firm, my name is ${name}. I would like to arrange a general consultation regarding ${label}.`
      : `Assalam-o-Alaikum Al-Asar Law Firm, I would like to arrange a general consultation regarding ${label}.`;
  btn.href = `${FIRM_CONTACT.whatsappHref}?text=${encodeURIComponent(msg)}`;
}

function bindContactForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const messageInput = document.getElementById('enquiry');
  const charCount = document.getElementById('char-count');
  const nameInput = document.getElementById('full-name');

  messageInput?.addEventListener('input', () => {
    if (charCount) charCount.textContent = `${messageInput.value.length}/1000`;
  });
  nameInput?.addEventListener('input', updateWhatsappHref);
  updateWhatsappHref();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.submittingEnquiry) return;

    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('enquiry-submit-btn');
    const submitLabel = document.getElementById('enquiry-submit-label');

    const name = (document.getElementById('full-name')?.value || '').trim();
    const phone = (document.getElementById('phone')?.value || '').trim();
    const email = (document.getElementById('email')?.value || '').trim();
    const message = (document.getElementById('enquiry')?.value || '').trim();
    const website = (document.getElementById('website-field')?.value || '').trim();

    const isUrdu = state.lang === 'ur';
    const showError = (text) => {
      if (feedback) {
        feedback.innerHTML = `<p class="form-error" role="alert" aria-live="assertive">${escapeHtml(text)}</p>`;
      }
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
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return showError(
        isUrdu
          ? 'براہ کرم درست ای میل پتہ درج کریں یا اسے خالی چھوڑ دیں۔'
          : 'Please enter a valid email address or leave it blank.'
      );
    }
    if (message.length < 10) {
      return showError(
        isUrdu
          ? 'براہ کرم مختصر عمومی پیغام درج کریں (کم از کم 10 حروف)۔ خفیہ تفصیلات شامل نہ کریں۔'
          : 'Please share a brief general message (at least 10 characters). Avoid confidential details.'
      );
    }

    state.submittingEnquiry = true;
    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = isUrdu ? 'ارسال ہو رہا ہے…' : 'Sending…';
    if (feedback) feedback.innerHTML = '';

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          category: state.selectedMatter,
          message,
          website,
          locale: state.lang,
        }),
      });
      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      // Never show a success message unless the server explicitly confirms ok === true
      if (!response.ok || !data.ok) {
        const fallbackErr = isUrdu
          ? 'آپ کی درخواست محفوظ نہیں ہو سکی۔ براہ کرم براہ راست 03187164200 پر کال یا واٹس ایپ کریں۔'
          : 'Your enquiry could not be saved right now. Please call or WhatsApp 03187164200 directly.';
        return showError(data.error || fallbackErr);
      }

      const refLine = data.reference
        ? `<p class="label-sm kicker-muted" style="margin-top:4px;">${isUrdu ? 'حوالہ نمبر' : 'Reference'}: ${escapeHtml(data.reference)}</p>`
        : '';

      if (data.emailSent === false && data.saved === true) {
        // Enquiry is safely stored in Supabase, but email notification could not be sent
        if (feedback) {
          feedback.innerHTML = `<div class="form-success" role="status" aria-live="polite">
            <p class="body-md" style="font-weight:600;">${escapeHtml(
              isUrdu
                ? 'آپ کی درخواست محفوظ ہو گئی ہے، تاہم فوری ای میل اطلاع میں تاخیر ہے۔ ہنگامی رابطے کے لیے 03187164200 پر کال کریں۔'
                : 'Your enquiry was saved, but our email notification was delayed. For urgent matters, please call 03187164200.'
            )}</p>
            ${refLine}
          </div>`;
        }
      } else {
        if (feedback) {
          feedback.innerHTML = `<div class="form-success" role="status" aria-live="polite">
            <p class="body-md" style="font-weight:600;">${escapeHtml(
              isUrdu
                ? 'شکریہ۔ آپ کی درخواست محفوظ ہو چکی ہے اور چیمبرز کو اطلاع بھیج دی گئی ہے۔'
                : data.message || 'Thank you. Your enquiry has been saved and our chambers have been notified.'
            )}</p>
            ${refLine}
          </div>`;
        }
      }
      form.reset();
      if (charCount) charCount.textContent = '0/1000';
      updateWhatsappHref();
    } catch {
      showError(
        isUrdu
          ? 'سرور سے رابطہ نہ ہو سکا۔ براہ کرم انٹرنیٹ چیک کریں یا براہ راست 03187164200 پر کال کریں۔'
          : 'Could not reach the server. Please check your connection or call 03187164200 directly.'
      );
    } finally {
      state.submittingEnquiry = false;
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = isUrdu ? 'درخواست ارسال کریں' : 'Send enquiry';
    }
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
    if (window.innerWidth >= 1024 && track) {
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
  if (e.key === 'Escape') {
    if (state.drawerOpen) closeDrawer();
    if (document.getElementById('preview-modal-backdrop')) closeModal();
    if (state.langMenuOpen) {
      state.langMenuOpen = false;
      document.getElementById('lang-toggle-btn')?.setAttribute('aria-expanded', 'false');
      document.getElementById('lang-menu')?.classList.remove('is-open');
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
