import { ASSETS } from './assets.js';
import {
  FIRM_CONTACT,
  FIRM_VALUES,
  HOME_CREDENTIALS,
  HOME_FAQS,
  INSIGHT_ARTICLES,
  LEGAL_NOTICES,
  MATTER_PREP_DATA,
  NAV_ITEMS,
  PRACTICE_ACCORDION_ITEMS,
  PRINCIPAL_ADVOCATE,
  TEAM_ROSTER,
} from './data.js';
import { escapeHtml, ICONS, logoMarkup, pillarMarkSvg, safeImageHtml } from './icons.js';
import { buildRoutePath } from './seo.js';

function arrowFor(lang) {
  return lang === 'ur' ? '↙' : '↗';
}

export function renderHeader(route, lang, langMenuOpen) {
  const isUrdu = lang === 'ur';
  const navLinks = NAV_ITEMS.map((item) => {
    const active = route === item.id;
    const href = buildRoutePath(item.id, lang);
    return `<a href="${escapeHtml(href)}" data-nav="${escapeHtml(item.id)}" class="nav-link ${active ? 'is-active' : ''}"${active ? ' aria-current="page"' : ''}>${escapeHtml(isUrdu ? item.labelUr : item.label)}</a>`;
  }).join('');

  return `
    <div class="container header-inner">
      <a href="${escapeHtml(buildRoutePath('home', lang))}" data-nav="home" aria-label="${isUrdu ? 'الاثر لاء فرم ہوم' : 'Al-Asar Law Firm Home'}">
        ${logoMarkup(lang, 'sm')}
      </a>

      <nav aria-label="${isUrdu ? 'بنیادی مینو' : 'Primary'}" class="primary-nav">
        ${navLinks}
      </nav>

      <div class="header-actions">
        <div class="lang-wrapper" id="lang-dropdown">
          <button type="button" class="lang-btn" id="lang-toggle-btn" aria-expanded="${langMenuOpen ? 'true' : 'false'}" aria-haspopup="menu" aria-label="${isUrdu ? 'زبان منتخب کریں' : 'Select language'}">
            ${ICONS.globe}
            <span>${isUrdu ? 'UR' : 'EN'}</span>
            ${ICONS.chevronDown}
          </button>
          <div class="lang-menu ${langMenuOpen ? 'is-open' : ''}" id="lang-menu" role="menu" aria-label="${isUrdu ? 'زبان' : 'Language'}">
            <button type="button" role="menuitem" lang="ur" dir="rtl" data-lang="ur" class="lang-option ${isUrdu ? 'is-selected' : ''}"${isUrdu ? ' aria-current="true"' : ''}>
              <span>UR</span>
              ${isUrdu ? '<span aria-hidden="true">✓</span>' : ''}
            </button>
            <button type="button" role="menuitem" lang="en" dir="ltr" data-lang="en" class="lang-option ${!isUrdu ? 'is-selected' : ''}"${!isUrdu ? ' aria-current="true"' : ''}>
              <span>EN</span>
              ${!isUrdu ? '<span aria-hidden="true">✓</span>' : ''}
            </button>
          </div>
        </div>

        <button type="button" class="btn btn-mint menu-toggle-btn" id="open-menu-btn" aria-label="${isUrdu ? 'مینو کھولیں' : 'Open navigation menu'}">
          <span>${isUrdu ? 'مینو' : 'Menu'}</span>
          ${ICONS.menu}
        </button>
      </div>
    </div>
  `;
}

export function renderFooter(lang) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);

  const navItemsHtml = NAV_ITEMS.map((item) => {
    const href = buildRoutePath(item.id, lang);
    return `<li><a href="${escapeHtml(href)}" data-nav="${escapeHtml(item.id)}" class="link-draw" style="font-weight:400;">${escapeHtml(isUrdu ? item.labelUr : item.label)}</a></li>`;
  }).join('');

  const practiceLinksHtml = PRACTICE_ACCORDION_ITEMS.map((item) => {
    const href = `${buildRoutePath('expertise', lang)}#${item.id}`;
    return `<li><a href="${escapeHtml(href)}" data-nav="expertise" data-anchor="${escapeHtml(item.id)}" class="link-draw" style="font-weight:400;">${escapeHtml(isUrdu ? item.titleUr : item.title)}</a></li>`;
  }).join('');

  return `
    <div class="footer-shell">
      <div class="footer-top">
        <span class="kicker kicker-mint">${isUrdu ? 'منڈی بہاؤالدین کے وکیل اور لاء فرم' : 'Law Firm in Mandi Bahauddin'}</span>
        <button type="button" id="back-to-top-btn" class="link-draw kicker" style="color:var(--pure-white);">
          <span>${isUrdu ? 'اوپر جائیں' : 'Back to top'}</span>
          <span aria-hidden="true">↑</span>
        </button>
      </div>

      <div class="rule-draw rule-dark"></div>

      <div class="footer-grid">
        <div class="stack-sm footer-brand-col">
          <a href="${escapeHtml(buildRoutePath('home', lang))}" data-nav="home" style="display:inline-flex;margin-bottom:8px;">
            ${logoMarkup(lang, 'md')}
          </a>
          <p class="title-lg">${isUrdu ? FIRM_CONTACT.principalAdvocateUr : FIRM_CONTACT.principalAdvocateEn}</p>
          <p class="body-sm text-muted-dark">${isUrdu ? 'الاثر لاء فرم · منڈی بہاؤالدین' : 'Al-Asar Law Firm · Mandi Bahauddin'}</p>
        </div>

        <div class="stack-sm">
          <p class="kicker kicker-mint">${isUrdu ? 'رہنمائی' : 'Navigation'}</p>
          <ul class="stack-sm body-sm text-muted-dark">${navItemsHtml}</ul>
        </div>

        <div class="stack-sm">
          <p class="kicker kicker-mint">${isUrdu ? 'شعبہ جات' : 'Practice Areas'}</p>
          <ul class="stack-sm body-sm text-muted-dark">${practiceLinksHtml}</ul>
        </div>

        <div class="stack-sm">
          <p class="kicker kicker-mint">${isUrdu ? 'رابطہ' : 'Contact'}</p>
          <div class="stack-sm body-sm text-muted-dark">
            <p class="font-mono tabular" dir="ltr"><a href="${escapeHtml(FIRM_CONTACT.phoneHref)}" class="link-draw" style="font-weight:400;">${escapeHtml(FIRM_CONTACT.phoneDisplay)}</a></p>
            <p dir="ltr"><a href="mailto:${escapeHtml(FIRM_CONTACT.email)}" class="link-draw" style="font-weight:400;">${escapeHtml(FIRM_CONTACT.email)}</a></p>
            <p>${escapeHtml(isUrdu ? FIRM_CONTACT.addressShortUr : FIRM_CONTACT.addressShortEn)}</p>
            <div style="display:flex;gap:16px;padding-top:4px;color:var(--mint);">
              <button type="button" class="link-draw" data-modal-kicker="${isUrdu ? 'سوشل رابطہ' : 'Chambers Profile'}" data-modal-title="${isUrdu ? 'لنکڈ ان پروفائل' : 'LinkedIn Profile'}" data-modal-body="${isUrdu ? 'الاثر لاء فرم اور ایڈووکیٹ نواب حسن سپرا کے پیشہ ورانہ رابطے اور قانونی اپ ڈیٹس کے لیے براہ راست فون یا واٹس ایپ پر رابطہ کریں۔' : 'Direct chamber inquiries for Advocate Nawab Hassan Sipra and Al-Asar Law Firm can be reached via phone (0318 7164200), email, or WhatsApp during court hours.'}">
                <span>${isUrdu ? 'لنکڈ ان' : 'LinkedIn'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
              </button>
              <button type="button" class="link-draw" data-modal-kicker="${isUrdu ? 'سوشل رابطہ' : 'Chambers Profile'}" data-modal-title="${isUrdu ? 'فیس بک پیج' : 'Facebook Page'}" data-modal-body="${isUrdu ? 'الاثر لاء فرم منڈی بہاؤالدین کے تازہ ترین مضامین اور قانونی رہنمائی کے لیے ہمارے چیمبرز سے براہ راست رابطہ کریں۔' : 'For updates, legal notes, and announcements from Office 396, District Courts Mandi Bahauddin, contact chambers directly via WhatsApp or email.'}">
                <span>${isUrdu ? 'فیس بک' : 'Facebook'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-lower">
        <div class="footer-wordmark-band">
          <div class="footer-pillar">${pillarMarkSvg('')}</div>
          <p class="footer-wordmark" data-footer-wordmark>${isUrdu ? 'الاثر' : 'AL-ASAR'}</p>
        </div>

        <div class="footer-bottom label-sm">
          <span>${isUrdu ? 'الاثر لاء فرم · منڈی بہاؤالدین' : 'Al-Asar Law Firm · Mandi Bahauddin'}</span>
          <div style="display:flex;gap:24px;">
            <button type="button" class="link-draw" style="font-weight:500;" data-legal="privacy">${isUrdu ? 'رازداری' : 'Privacy'}</button>
            <button type="button" class="link-draw" style="font-weight:500;" data-legal="disclaimer">${isUrdu ? 'قانونی دستبرداری' : 'Legal disclaimer'}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderCtaBand(lang, kickerPrefix = '', showHours = true) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);
  const kicker = isUrdu
    ? 'رابطہ کریں'
    : kickerPrefix
      ? `${kickerPrefix} / Get in touch`
      : 'Get in touch';

  return `
    <section class="band-compact bg-mint">
      <div class="container grid-12" style="align-items:end;">
        <div class="col-span-7 stack-lg reveal">
          <p class="kicker kicker-dark">${escapeHtml(kicker)}</p>
          <h2 class="display-lg text-balance" style="color:var(--dark-green);">
            ${isUrdu ? 'آئیں آپ کے قانونی معاملے پر بات کریں۔' : 'Let’s talk about your legal matter.'}
          </h2>
          <p class="body-lg" style="color:rgba(5,44,40,0.9);">
            ${isUrdu ? 'مستحق موکلین کے لیے مفت قانونی مشورہ دستیاب ہو سکتا ہے۔' : 'Free consultations may be available for deserving clients.'}
          </p>
          <div class="btn-row" style="padding-top:4px;">
            <a href="${escapeHtml(FIRM_CONTACT.phoneHref)}" class="btn btn-dark btn-dark-on-mint">
              <span>${isUrdu ? 'کال کریں' : 'Call'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </a>
            <a href="${escapeHtml(FIRM_CONTACT.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-dark-on-mint">
              <span>${isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </a>
            <button type="button" data-nav="contact" class="btn btn-white">
              <span>${isUrdu ? 'رابطہ صفحہ' : 'Contact page'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </button>
          </div>
        </div>

        <div class="col-span-5 stack-sm reveal" style="color:var(--dark-green);">
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" class="link-draw font-mono tabular" dir="ltr" data-copy="${escapeHtml(FIRM_CONTACT.phoneDisplay)}" data-copy-target="phone" title="${isUrdu ? 'نمبر کاپی کریں' : 'Click to copy phone number'}">
              ${escapeHtml(FIRM_CONTACT.phoneDisplay)}
            </button>
            <span class="copied-note sr-only" data-copied-badge="phone">${ICONS.check}<span>${isUrdu ? 'کاپی ہوگیا' : 'Copied'}</span></span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" class="link-draw" dir="ltr" data-copy="${escapeHtml(FIRM_CONTACT.email)}" data-copy-target="email" title="${isUrdu ? 'ای میل کاپی کریں' : 'Click to copy email address'}">
              ${escapeHtml(FIRM_CONTACT.email)}
            </button>
            <span class="copied-note sr-only" data-copied-badge="email">${ICONS.check}<span>${isUrdu ? 'کاپی ہوگیا' : 'Copied'}</span></span>
          </div>
          <p class="body-md">${escapeHtml(isUrdu ? FIRM_CONTACT.addressUr : FIRM_CONTACT.addressEn)}</p>
          ${showHours ? `<p class="label-sm" style="padding-top:4px;">${escapeHtml(isUrdu ? FIRM_CONTACT.hoursUr : FIRM_CONTACT.hoursEn)}</p>` : ''}
        </div>
      </div>
    </section>
  `;
}

export function renderSideDrawer(route, lang) {
  const isUrdu = lang === 'ur';
  const links = NAV_ITEMS.map((item) => {
    const active = route === item.id;
    return `<a href="${escapeHtml(buildRoutePath(item.id, lang))}" data-nav="${escapeHtml(item.id)}" data-close-drawer class="drawer-link ${active ? 'is-active' : ''}"${active ? ' aria-current="page"' : ''}>
      <span class="drawer-link-left">
        <span class="font-mono label-sm tabular" style="color:var(--mint);">${escapeHtml(item.index)}</span>
        <span class="drawer-link-title">${escapeHtml(isUrdu ? item.labelUr : item.label)}</span>
      </span>
      <span aria-hidden="true" style="color:var(--mint);">${isUrdu ? '←' : '→'}</span>
    </a>`;
  }).join('');

  return `
    <div class="drawer-backdrop" id="side-drawer-backdrop" role="dialog" aria-modal="true" aria-label="${isUrdu ? 'سائٹ فہرست' : 'Primary Side Navigation'}">
      <aside class="drawer-panel">
        <div class="drawer-header">
          <a href="${escapeHtml(buildRoutePath('home', lang))}" data-nav="home" data-close-drawer>
            ${logoMarkup(lang, 'sm')}
          </a>
          <button type="button" class="drawer-close-btn" id="close-menu-btn" aria-label="${isUrdu ? 'مینو بند کریں' : 'Close navigation menu'}">
            ${ICONS.close}
          </button>
        </div>
        <nav class="drawer-nav" aria-label="${isUrdu ? 'فہرست مینو' : 'Main Pages'}">
          <div class="drawer-nav-meta">
            <p class="kicker kicker-mint">${isUrdu ? 'فہرستِ صفحات' : 'Navigation Index'}</p>
            <div style="display:flex;align-items:center;gap:10px;" role="group" aria-label="${isUrdu ? 'زبان' : 'Language'}">
              <button type="button" class="drawer-lang-btn ${isUrdu ? 'is-active' : ''}" data-lang="ur" data-close-drawer lang="ur" dir="rtl"${isUrdu ? ' aria-current="true"' : ''}>UR</button>
              <span aria-hidden="true" style="color:var(--dark-outline-variant);">|</span>
              <button type="button" class="drawer-lang-btn ${!isUrdu ? 'is-active' : ''}" data-lang="en" data-close-drawer lang="en" dir="ltr"${!isUrdu ? ' aria-current="true"' : ''}>EN</button>
            </div>
          </div>
          ${links}
        </nav>
        <div class="drawer-footer">
          <div class="drawer-footer-actions">
            <a href="${escapeHtml(FIRM_CONTACT.phoneHref)}" class="btn btn-mint">${isUrdu ? 'کال کریں ↙' : 'Call ↗'}</a>
            <a href="${escapeHtml(FIRM_CONTACT.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-subtle">${isUrdu ? 'واٹس ایپ ↙' : 'WhatsApp ↗'}</a>
          </div>
          <p class="label-sm" style="color:var(--mint);line-height:1.55;">
            ${isUrdu ? 'آفس 396 · ڈسٹرکٹ کورٹس<br />منڈی بہاؤالدین' : 'Office 396 · District Courts<br />Mandi Bahauddin'}
          </p>
        </div>
      </aside>
    </div>
  `;
}

export function renderModal({ kicker, title, body, showContactAction }, lang) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);
  return `
    <div class="modal-backdrop" id="preview-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="preview-modal-title">
      <div class="modal-card">
        <div class="modal-header">
          <div class="stack-sm">
            <p class="kicker kicker-forest">${escapeHtml(kicker || (isUrdu ? 'دستاویز کا جائزہ' : 'Document Preview'))}</p>
            <h2 id="preview-modal-title" class="headline-md">${escapeHtml(title)}</h2>
          </div>
          <button type="button" class="btn btn-dark" id="close-modal-btn">
            ${isUrdu ? 'بند کریں ×' : 'Close ×'}
          </button>
        </div>
        <p class="body-lg text-muted-light">${escapeHtml(body)}</p>
        ${showContactAction ? `
          <div class="modal-footer">
            <span class="kicker kicker-forest">${isUrdu ? 'الاثر لاء فرم · آفس 396' : 'Al-Asar Law Firm · Office 396'}</span>
            <button type="button" class="btn btn-dark" data-nav="contact" id="modal-contact-btn">
              <span>${isUrdu ? 'چیمبرز سے رابطہ کریں' : 'Discuss with Chambers'}</span>
              <span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderRosterGrid(lang, options = {}) {
  const isUrdu = lang === 'ur';
  const interactive = Boolean(options.interactive);
  return `
    <div class="team-editorial-ledger${interactive ? ' team-editorial-pinned team-editorial-scroll-only' : ''}">
      ${TEAM_ROSTER.map((member, idx) => `
        <article class="team-editorial-row reveal${interactive && idx === 0 ? ' is-active' : ''}"${interactive ? ` data-team-row="${idx}" role="button" tabindex="0"` : ''}>
          <div class="team-editorial-inner">
            <span class="team-editorial-num font-mono tabular" aria-hidden="true">${escapeHtml(member.index)}</span>
            <h3 class="team-editorial-name">${escapeHtml(isUrdu ? member.displayNameUr : member.displayName)}</h3>
            <span class="team-editorial-emblem" aria-hidden="true">${pillarMarkSvg('team-emblem-svg')}</span>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderPinnedTeamSection(lang, options = {}) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);
  const {
    kicker = isUrdu ? 'قانونی ٹیم' : 'The Team',
    heading = isUrdu ? 'الاثر کی ٹیم۔' : 'Chambers Team.',
    showCta = true,
  } = options;

  return `
    <section id="chambers-team" class="team-track bg-offwhite">
      <div class="team-sticky">
        <div class="container stack-lg">
          <div>
            <div class="section-head" style="margin-bottom:0;">
              <div class="stack-sm reveal">
                <p class="kicker kicker-forest">${escapeHtml(kicker)}</p>
                <h2 class="display-md">${escapeHtml(heading)}</h2>
              </div>
              <div class="reveal" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
                <span class="team-step-counter font-mono tabular" id="team-step-counter">01 / 0${TEAM_ROSTER.length}</span>
                ${showCta ? `
                  <button type="button" data-nav="team" class="btn btn-dark">
                    <span>${isUrdu ? 'ٹیم صفحہ دیکھیں' : 'View team page'}</span>
                    <span class="hover-arrow" aria-hidden="true">${arrow}</span>
                  </button>
                ` : ''}
              </div>
            </div>
            <div class="team-progress-rail" aria-hidden="true">
              <div class="team-progress-fill" id="team-progress-fill"></div>
            </div>
          </div>
          ${renderRosterGrid(lang, { interactive: true })}
        </div>
      </div>
    </section>
  `;
}

function renderRosterList(lang) {
  const isUrdu = lang === 'ur';
  return `
    <div class="team-roster-list">
      ${TEAM_ROSTER.map((member) => `
        <div class="team-roster-row reveal">
          <div class="team-roster-left">
            <span class="label-sm kicker-forest font-mono tabular">${escapeHtml(member.index)}</span>
            <h3 class="headline-sm">${escapeHtml(isUrdu ? member.displayNameUr : member.displayName)}</h3>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/* ==========================================================================
   Page Views
   ========================================================================== */

export function renderHomePage(lang, activePracticeId) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);
  const activeIdx = Math.max(0, PRACTICE_ACCORDION_ITEMS.findIndex((p) => p.id === activePracticeId));

  // No hover preview image attributes on the pinned Practice Areas accordion
  const accordionHtml = PRACTICE_ACCORDION_ITEMS.map((item, idx) => {
    const isOpen = item.id === activePracticeId;
    return `
      <div class="accordion-row ${isOpen ? 'is-open' : ''}" data-practice-row="${escapeHtml(item.id)}">
        <button type="button" class="accordion-trigger" data-practice-toggle="${escapeHtml(item.id)}" data-practice-idx="${idx}" aria-expanded="${isOpen ? 'true' : 'false'}">
          <span class="accordion-title">${escapeHtml(isUrdu ? item.titleUr : item.title)}</span>
          <span class="accordion-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
        </button>
        <div class="accordion-panel">
          <div class="accordion-panel-inner">
            <div class="accordion-body">
              <p class="body-md text-muted-dark">${escapeHtml(isUrdu ? item.descriptionUr : item.description)}</p>
              <div class="accordion-cta-wrap">
                <button type="button" data-nav="contact" class="btn btn-mint">
                  <span>${isUrdu ? 'مشورہ کریں' : 'Discuss this matter'}</span>
                  <span class="hover-arrow" aria-hidden="true">${arrow}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const homeInsights = INSIGHT_ARTICLES.slice(0, 3);

  return `<main>
    <!-- Hero Banner — Centered Copy Directly On Scroll-Expanding Pinned Chambers Image -->
    <section id="home-hero" class="hero-track">
      <div class="hero-sticky">
        <div class="hero-bg hero-expand-frame" id="hero-media-frame" aria-hidden="true">
          ${safeImageHtml({ src: ASSETS.homeHero, alt: isUrdu ? 'الاثر لاء فرم منڈی بہاؤالدین کے چیمبرز' : 'Al-Asar Law Firm chambers in Mandi Bahauddin', ariaHidden: true, priority: true })}
          <div class="hero-frame-scrim" aria-hidden="true"></div>
        </div>

        <div class="hero-center-stage">
          <div class="container">
            <div class="hero-content hero-content-centered hero-enter stack-md" id="hero-copy-block">
              <p class="kicker kicker-mint reveal hero-d1">
                ${isUrdu ? 'منڈی بہاؤالدین کے وکیل اور لاء فرم · آفس 396' : 'Advocate & Law Firm in Mandi Bahauddin · Office 396'}
              </p>
              <h1 class="display-xl text-balance reveal hero-d2">
                ${isUrdu ? 'قانونی رہنمائی۔ واضح سمت۔' : 'Legal counsel. Clear direction.'}
              </h1>
              <p class="body-lg text-muted-dark reveal hero-d3 hero-lead-centered">
                ${isUrdu
                  ? 'ایڈووکیٹ نواب حسن سپرا کی قیادت میں دیوانی، فوجداری، عائلی اور ٹیکس و کارپوریٹ معاملات میں منظم وکالت۔'
                  : 'Led by Advocate Nawab Hassan Sipra across civil, criminal, family, and tax and corporate matters.'}
              </p>
              <div class="btn-row btn-row-centered reveal hero-d4" style="padding-top:4px;">
                <button type="button" data-nav="contact" class="btn btn-mint">
                  <span>${isUrdu ? 'رابطہ کریں' : 'Get in touch'}</span>
                  <span class="hover-arrow" aria-hidden="true">${arrow}</span>
                </button>
                <a href="#practice-areas" data-scroll="#practice-areas" class="btn btn-outline-dark">
                  <span>${isUrdu ? 'ہماری مہارت دیکھیں' : 'Explore our expertise'}</span>
                  <span class="hover-arrow-down" aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="hero-dot-ring" id="hero-dot-ring" aria-hidden="true"></div>
      </div>
    </section>

    <!-- The Firm (enters cleanly as the next normal section after banner + text scroll up) -->
    <section id="firm-intro" class="band bg-offwhite hero-cover-next">
      <div class="container grid-12" style="align-items:start;">
        <div class="col-span-3 sticky-col stack-sm">
          <p class="kicker kicker-forest reveal">${isUrdu ? 'لاء فرم' : 'The Firm'}</p>
          <div class="rule-draw rule-short rule-forest"></div>
        </div>
        <div class="col-span-9 stack-lg">
          <h2 class="display-md text-balance reveal" style="max-width:760px;">
            ${isUrdu
              ? 'منڈی بہاؤالدین کی لاء فرم جہاں قانونی معاملات کی واضح اور دیانتدارانہ رہنمائی ملتی ہے۔'
              : 'A law firm in Mandi Bahauddin built on clear, honest legal guidance.'}
          </h2>
          <p class="body-lg text-muted-light reveal">
            ${isUrdu
              ? 'الاثر لاء فرم میں ہر مقدمے کا آغاز حقائق، قانونی چارہ جوئی اور حقیقت پسندانہ مدت کے دیانتدارانہ جائزے سے ہوتا ہے—تاکہ منڈی بہاؤالدین، پھالیہ، کھاریاں اور جہلم کے موکلین مکمل وضاحت کے ساتھ عدالت میں پیش ہوں۔'
              : 'At Al-Asar Law Firm, every file begins with a candid assessment of facts, statutory remedies, and realistic timelines—serving clients across Mandi Bahauddin, Phalia, Kharian, and Jhelum.'}
          </p>
          <div class="reveal">
            <button type="button" data-nav="about" class="btn btn-dark">
              <span>${isUrdu ? 'فرم کے بارے میں' : 'About the firm'}</span>
              <span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Practice Areas — Pinned Scroll-Driven Accordion (no hover images) -->
    <section id="practice-areas" class="practice-track">
      <div class="practice-sticky">
        <div class="container">
          <div class="section-head" style="margin-bottom:24px;">
            <div class="stack-sm reveal">
              <div style="display:flex;align-items:center;gap:12px;">
                <p class="kicker kicker-mint">${isUrdu ? 'مہارت کے شعبے' : 'Practice Areas'}</p>
                <span class="step-counter tabular" id="practice-step-counter" aria-live="polite">0${activeIdx + 1} / 0${PRACTICE_ACCORDION_ITEMS.length}</span>
              </div>
              <h2 class="display-md">${isUrdu ? 'قانونی خدمات کے شعبے۔' : 'Areas of expertise.'}</h2>
            </div>
            <div class="reveal">
              <button type="button" data-nav="expertise" class="link-draw" style="color:var(--mint);">
                <span>${isUrdu ? 'تمام شعبہ جات دیکھیں' : 'View all practice areas'}</span>
                <span class="hover-arrow" aria-hidden="true">${arrow}</span>
              </button>
            </div>
          </div>

          <div class="practice-progress-rail">
            <div class="practice-progress-fill" id="practice-progress-fill"></div>
          </div>

          <div id="practice-accordion-list">${accordionHtml}</div>
        </div>
      </div>
    </section>

    <!-- Meet the Advocate (ONLY portrait on Home: advocateNawabHassanPortrait) -->
    <section class="band bg-offwhite">
      <div class="container grid-12" style="align-items:start;">
        <div class="col-span-5 sticky-col reveal">
          <figure class="safe-img-frame portrait-frame">
            ${safeImageHtml({ src: PRINCIPAL_ADVOCATE.image, alt: isUrdu ? 'ایڈووکیٹ نواب حسن سپرا — وکیل منڈی بہاؤالدین' : 'Advocate Nawab Hassan Sipra — Advocate in Mandi Bahauddin', objTop: true })}
          </figure>
        </div>
        <div class="col-span-7 stack-lg" style="padding-block:16px;">
          <p class="kicker kicker-forest reveal">${isUrdu ? 'منڈی بہاؤالدین کے وکیل' : 'Advocate in Mandi Bahauddin'}</p>
          <div class="stack-sm reveal">
            <h2 class="display-md">${escapeHtml(isUrdu ? PRINCIPAL_ADVOCATE.nameUr : PRINCIPAL_ADVOCATE.name)}</h2>
            <p class="label-sm text-muted-light">
              ${isUrdu ? 'ایڈووکیٹ · پرنسپل · پریکٹس 2023 سے' : 'Advocate · Principal · Practising since 2023'}
            </p>
          </div>
          <div class="rule-draw rule-mid rule-forest"></div>
          <p class="body-lg text-muted-light reveal">
            ${isUrdu
              ? 'ڈسٹرکٹ کورٹس منڈی بہاؤالدین کے آفس 396 سے الاثر لاء فرم کی قیادت کرتے ہوئے، ایڈووکیٹ نواب حسن سپرا گہری قانونی تیاری کو واضح اور قابلِ رسائی مشاورت کے ساتھ یکجا کرتے ہیں۔'
              : 'Leading Al-Asar Law Firm from Office 396 at District Courts Mandi Bahauddin, Advocate Nawab Hassan Sipra combines thorough statutory preparation with clear, approachable client counsel.'}
          </p>
          <div class="reveal">
            <button type="button" data-nav="about" class="btn btn-dark">
              <span>${isUrdu ? 'ایڈووکیٹ سے ملیں' : 'Meet the advocate'}</span>
              <span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Credentials — Architectural 3-Column Standing Triptych (Unique image: homeCredentialsBg) -->
    <section class="band credentials-band">
      <div class="hero-bg" data-parallax="creds" aria-hidden="true">
        ${safeImageHtml({ src: ASSETS.homeCredentialsBg, alt: '', ariaHidden: true })}
      </div>
      <div class="credentials-scrim" aria-hidden="true"></div>
      <div class="container" style="position:relative;z-index:2;">
        <div class="section-head">
          <div class="stack-sm reveal">
            <p class="kicker kicker-mint">${isUrdu ? 'پیشہ ورانہ اسناد' : 'Credentials'}</p>
            <h2 class="display-md text-balance">${isUrdu ? 'مصدقہ حیثیت۔ شفاف ریکارڈ۔' : 'Verified standing. Clear record.'}</h2>
          </div>
          <div class="reveal">
            <button type="button" data-nav="credentials" class="btn btn-mint">
              <span>${isUrdu ? 'تمام اسناد دیکھیں' : 'All credentials'}</span>
              <span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </button>
          </div>
        </div>

        <div class="cred-triptych">
          ${HOME_CREDENTIALS.map((cred, i) => `
            <button type="button" class="cred-plinth${i === 0 ? ' cred-plinth-lead' : ''} reveal" data-modal-kicker="${isUrdu ? 'دستاویز کا جائزہ' : 'Document Preview'}" data-modal-title="${escapeHtml(isUrdu ? cred.modalTitleUr : cred.modalTitle)}" data-modal-body="${escapeHtml(isUrdu ? cred.modalBodyUr : cred.modalBody)}">
              <div class="cred-plinth-top">
                <span class="cred-plinth-num font-mono tabular" aria-hidden="true">0${i + 1}</span>
                <span class="cred-status-tag font-mono">${escapeHtml(isUrdu ? cred.footerLabelUr : cred.footerLabel)}</span>
              </div>

              <div class="cred-plinth-body stack-sm">
                <p class="kicker kicker-mint">${escapeHtml(isUrdu ? cred.kickerUr : cred.kicker)}</p>
                <h3 class="${i === 0 ? 'display-sm' : 'headline-sm'} cred-plinth-title">${escapeHtml(isUrdu ? cred.titleUr : cred.title)}</h3>
                <p class="${i === 0 ? 'body-md' : 'body-sm'} text-muted-dark">${escapeHtml(isUrdu ? cred.summaryUr : cred.summary)}</p>
              </div>

              <div class="cred-plinth-foot">
                <span class="cred-plinth-action label-sm">${escapeHtml(isUrdu ? cred.buttonLabelUr : cred.buttonLabel)}</span>
                <span class="cred-plinth-arrow" aria-hidden="true">${arrow}</span>
              </div>
            </button>
          `).join('')}
        </div>

        <div class="cred-anchor-bar reveal">
          <div class="cred-anchor-item">
            <span class="cred-anchor-label font-mono">${isUrdu ? 'دفتر' : 'Chambers'}</span>
            <span class="cred-anchor-val">${escapeHtml(isUrdu ? FIRM_CONTACT.addressShortUr : FIRM_CONTACT.addressShortEn)}</span>
          </div>
          <div class="cred-anchor-item">
            <span class="cred-anchor-label font-mono">${isUrdu ? 'پریکٹس' : 'Practice'}</span>
            <span class="cred-anchor-val">${isUrdu ? '2023 سے فعال' : 'Active since 2023'}</span>
          </div>
          <div class="cred-anchor-item">
            <span class="cred-anchor-label font-mono">${isUrdu ? 'اوقاتِ کار' : 'Hours'}</span>
            <span class="cred-anchor-val">${escapeHtml(isUrdu ? FIRM_CONTACT.hoursUr : FIRM_CONTACT.hoursEn)}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- The Team — Pinned Scroll-Driven Roll-Call Spotlight (Names ONLY, no hover, scroll-driven) -->
    ${renderPinnedTeamSection(lang, {
      kicker: isUrdu ? 'قانونی ٹیم' : 'The Team',
      heading: isUrdu ? 'الاثر کی ٹیم۔' : 'Chambers Team.',
      showCta: true,
    })}

    <!-- Legal Briefings — Asymmetric Editorial Broadsheet Spread (opens in-place reader modal) -->
    <section class="band bg-beige">
      <div class="container">
        <div class="section-head">
          <div class="stack-sm reveal">
            <p class="kicker kicker-forest">${isUrdu ? 'قانونی معلومات' : 'Qanooni Maloomat · Legal Briefings'}</p>
            <h2 class="display-md">${isUrdu ? 'قانونی معلومات اور رہنما نکات۔' : 'Law, Demystified.'}</h2>
          </div>
          <div class="reveal">
            <span class="label-sm kicker-forest">${isUrdu ? 'مختصر مطالعہ کے لیے کسی بھی کارڈ پر کلک کریں' : 'Select any briefing to read'}</span>
          </div>
        </div>

        <div class="insight-spread-grid">
          ${(() => {
            const lead = homeInsights[0];
            const dispatches = homeInsights.slice(1);
            return `
              <article class="insight-lead-card reveal" data-article-id="${escapeHtml(lead.id)}" role="button" tabindex="0">
                <div class="insight-lead-top">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span class="kicker kicker-mint">${escapeHtml(isUrdu ? lead.kickerUr : lead.kicker)}</span>
                    <span class="label-sm text-muted-dark">· ${escapeHtml(isUrdu ? lead.readTimeUr : lead.readTime)}</span>
                  </div>
                  <span class="insight-lead-num font-mono tabular" aria-hidden="true">${escapeHtml(lead.index)}</span>
                </div>
                <div class="insight-lead-body stack-md">
                  <h3 class="display-sm insight-lead-title">${escapeHtml(isUrdu ? lead.titleUr : lead.title)}</h3>
                  <p class="body-lg text-muted-dark">${escapeHtml(isUrdu ? lead.excerptUr : lead.excerpt)}</p>
                </div>
                <div class="insight-lead-foot">
                  <span class="label-sm" style="color:var(--mint);">${escapeHtml(isUrdu ? lead.reviewStatusUr : lead.reviewStatus)}</span>
                  <span class="insight-lead-cta">
                    <span>${isUrdu ? 'مضمون پڑھیں' : 'Read briefing'}</span>
                    <span class="hover-arrow" aria-hidden="true">${arrow}</span>
                  </span>
                </div>
              </article>

              <div class="insight-dispatch-stack">
                ${dispatches.map((article) => `
                  <article class="insight-dispatch-row reveal" data-article-id="${escapeHtml(article.id)}" role="button" tabindex="0">
                    <div class="insight-dispatch-meta">
                      <span class="insight-dispatch-num font-mono tabular" aria-hidden="true">${escapeHtml(article.index)}</span>
                      <span class="label-sm kicker-forest">${escapeHtml(isUrdu ? article.kickerUr : article.kicker)}</span>
                      <span class="label-sm kicker-muted" style="margin-inline-start:auto;">${escapeHtml(isUrdu ? article.readTimeUr : article.readTime)}</span>
                    </div>
                    <h3 class="headline-sm insight-dispatch-title">${escapeHtml(isUrdu ? article.titleUr : article.title)}</h3>
                    <p class="body-sm text-muted-light">${escapeHtml(isUrdu ? article.excerptUr : article.excerpt)}</p>
                    <span class="link-draw insight-dispatch-link">
                      <span>${isUrdu ? 'مضمون پڑھیں' : 'Read note'}</span>
                      <span class="hover-arrow" aria-hidden="true">${arrow}</span>
                    </span>
                  </article>
                `).join('')}
              </div>
            `;
          })()}
        </div>
      </div>
    </section>

    <!-- Frequently Asked Questions — Pinned Scroll-Driven Accordion (matches FAQPage JSON-LD) -->
    <section id="common-questions" class="faq-track bg-offwhite">
      <div class="faq-sticky">
        <div class="container grid-12" style="align-items:start;">
          <div class="col-span-4 stack-sm reveal">
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <p class="kicker kicker-forest">${isUrdu ? 'عمومی سوالات' : 'Common Questions'}</p>
              <span class="faq-step-counter tabular" id="faq-step-counter" aria-live="polite">01 / 0${HOME_FAQS.length}</span>
            </div>
            <h2 class="display-md">${isUrdu ? 'منڈی بہاؤالدین میں قانونی مشاورت۔' : 'Frequently asked questions.'}</h2>
            <p class="body-md text-muted-light">${isUrdu ? 'الاثر لاء فرم، اوقاتِ کار اور رابطے کے بارے میں مختصر معلومات۔' : 'Key details on reaching an advocate at Al-Asar Law Firm in Mandi Bahauddin.'}</p>
            <div class="faq-progress-rail" aria-hidden="true">
              <div class="faq-progress-fill" id="faq-progress-fill"></div>
            </div>
          </div>
          <div class="col-span-8 reveal">
            <div class="faq-list" id="faq-accordion-list">
              ${HOME_FAQS.map((item, idx) => {
                const isOpen = idx === 0;
                const panelId = `faq-panel-${idx}`;
                return `
                  <div class="faq-row${isOpen ? ' is-open' : ''}" data-faq-row="${idx}">
                    <button
                      type="button"
                      class="faq-trigger"
                      data-faq-toggle="${idx}"
                      aria-expanded="${isOpen ? 'true' : 'false'}"
                      aria-controls="${panelId}"
                    >
                      <span class="faq-question-wrap">
                        <span class="faq-index font-mono tabular" aria-hidden="true">0${idx + 1}</span>
                        <span class="faq-question">${escapeHtml(isUrdu ? item.qUr : item.q)}</span>
                      </span>
                      <span class="faq-toggle-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
                    </button>
                    <div id="${panelId}" class="faq-panel" role="region">
                      <div class="faq-panel-inner">
                        <div class="faq-answer">
                          <p class="body-md text-muted-light">${escapeHtml(isUrdu ? item.aUr : item.a)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderCtaBand(lang, '', true)}
  </main>`;
}

export function renderAboutPage(lang) {
  const isUrdu = lang === 'ur';

  const stats = isUrdu
    ? [
        ['شعبہ جات', '04 بنیادی شعبے'],
        ['پرنسپل', 'نواب حسن سپرا'],
        ['چیمبرز', 'آفس 396'],
        ['پریکٹس آغاز', '2023 سے'],
      ]
    : [
        ['Disciplines', '04 Core Areas'],
        ['Principal', 'Nawab Hassan Sipra'],
        ['Chambers', 'Office 396'],
        ['Practising Since', '2023'],
      ];

  const milestones = isUrdu
    ? [
        ['2023', 'منڈی بہاؤالدین میں آغاز', 'دیوانی، فوجداری، عائلی اور ٹیکس مشاورت کے لیے خود مختار چیمبرز کا قیام۔'],
        ['آفس 396', 'ڈسٹرکٹ کورٹس چیمبرز', 'لائرز منی کلب کے قریب روزانہ عدالتی پیشیاں اور رازدارانہ ملاقاتیں۔'],
        ['04 اضلاع', 'علاقائی رسائی', 'منڈی بہاؤالدین، جہلم، کھاریاں اور پھالیہ میں انگریزی، اردو اور پنجابی میں خدمات۔'],
      ]
    : [
        ['2023', 'Founded in Mandi Bahauddin', 'Independent chambers established for disciplined civil, criminal, family, and tax counsel.'],
        ['Office 396', 'District Courts Chambers', 'Daily appearances and confidential consultations near Lawyers Mini Club.'],
        ['04 Regions', 'Regional Reach', 'Serving Mandi Bahauddin, Jhelum, Kharian, and Phalia in English, Urdu, and Punjabi.'],
      ];

  return `<main>
    <!-- Full-Width Unique WebP Banner: bannerAbout -->
    <section class="hero-banner hero-banner-wide border-b-dark">
      <div class="hero-bg" data-parallax="hero" aria-hidden="true">
        ${safeImageHtml({ src: ASSETS.bannerAbout, alt: isUrdu ? 'پنجاب ڈسٹرکٹ کورٹس کے چیمبرز کا برآمدہ' : 'Sunlit arched veranda corridor of law chambers in Punjab', ariaHidden: true, priority: true })}
      </div>
      <div class="hero-scrim-side" aria-hidden="true"></div>
      <div class="banner-shell">
        <div class="hero-content hero-enter stack-lg">
          <p class="kicker kicker-mint reveal hero-d1">${isUrdu ? '02 / الاثر لاء فرم کا تعارف' : '02 / About Al-Asar Law Firm'}</p>
          <h1 class="display-xl text-balance reveal hero-d2" style="max-width:920px;">
            ${isUrdu ? 'اصولوں پر قائم۔ منڈی بہاؤالدین سے وابستہ۔' : 'Built on principle. Grounded in Mandi Bahauddin.'}
          </h1>
          <p class="body-lg text-muted-dark reveal hero-d3" style="max-width:620px;">
            ${isUrdu
              ? 'آفس 396، ڈسٹرکٹ کورٹس، لائرز منی کلب کے قریب منڈی بہاؤالدین میں ایڈووکیٹ نواب حسن سپرا کی قیادت میں خود مختار قانونی چیمبرز۔'
              : 'An independent law firm in Mandi Bahauddin led by Advocate Nawab Hassan Sipra from Office 396, District Courts, near Lawyers Mini Club.'}
          </p>
        </div>
        <div class="banner-datum-strip reveal hero-d4">
          ${stats.map(([label, val]) => `
            <div class="banner-datum-cell">
              <span class="kicker kicker-mint">${escapeHtml(label)}</span>
              <span class="banner-datum-val tabular">${escapeHtml(val)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 01 / Firm History & Foundation — Redesigned Editorial Monograph Layout -->
    <section class="band bg-offwhite">
      <div class="container stack-xl">
        <div class="history-masthead reveal">
          <div class="stack-sm">
            <p class="kicker kicker-forest">${isUrdu ? '01 / فرم کی بنیاد اور تاریخ' : '01 / Firm History & Foundation'}</p>
            <h2 class="display-lg text-balance" style="max-width:740px;">
              ${isUrdu
                ? 'ایک چیمبرز ڈیسک سے ہمہ جہت قانونی مشاورت تک۔'
                : 'From a single chambers desk to a multi-disciplinary legal practice.'}
            </h2>
          </div>
          <span class="history-year-mark font-mono tabular" aria-hidden="true">2023</span>
        </div>

        <div class="history-editorial-grid">
          <figure class="history-photo-plate reveal">
            <!-- Unique image: aboutChambersDesk -->
            <div class="safe-img-frame history-img-wrap">
              ${safeImageHtml({ src: ASSETS.aboutChambersDesk, alt: isUrdu ? 'الاثر لاء فرم آفس 396 ڈسٹرکٹ کورٹس منڈی بہاؤالدین' : 'Al-Asar Law Firm consultation desk at Office 396, District Courts Mandi Bahauddin' })}
            </div>
            <figcaption class="history-photo-cap label-sm">
              <span>${isUrdu ? 'الاثر چیمبرز' : 'Al-Asar Chambers'}</span>
              <span class="font-mono">${isUrdu ? 'آفس 396 · منڈی بہاؤالدین' : 'Office 396 · Mandi Bahauddin'}</span>
            </figcaption>
          </figure>

          <div class="history-copy-col stack-lg reveal">
            <p class="history-lead">
              ${isUrdu
                ? 'الاثر لاء فرم کا قیام 2023 میں منڈی بہاؤالدین میں اس واضح مقصد کے ساتھ عمل میں آیا کہ پیچیدہ قانونی زبان کی جگہ منظم عدالتی تیاری اور دیانتدارانہ، براہ راست رہنمائی فراہم کی جائے۔'
                : 'Al-Asar Law Firm was founded in Mandi Bahauddin in 2023 with a clear purpose: to replace opaque legal jargon with disciplined courtroom preparation and honest, direct client guidance.'}
            </p>
            <p class="body-md text-muted-light">
              ${isUrdu
                ? 'آفس 396، ڈسٹرکٹ کورٹس، لائرز منی کلب کے قریب واقع ہماری فرم منڈی بہاؤالدین، جہلم، کھاریاں اور پھالیہ کے موکلین کو انگریزی، اردو اور پنجابی میں خدمات فراہم کرتی ہے۔'
                : 'Located at Office 396, District Courts, near Lawyers Mini Club, the firm serves clients across Mandi Bahauddin, Jhelum, Kharian, and Phalia in English, Urdu, and Punjabi.'}
            </p>

            <dl class="history-facts-ledger">
              <div class="history-fact-row">
                <dt class="kicker kicker-forest">${isUrdu ? 'مقام' : 'Location'}</dt>
                <dd class="body-md">${escapeHtml(isUrdu ? FIRM_CONTACT.addressUr : FIRM_CONTACT.addressEn)}</dd>
              </div>
              <div class="history-fact-row">
                <dt class="kicker kicker-forest">${isUrdu ? 'اوقاتِ کار' : 'Office Hours'}</dt>
                <dd class="body-md">${escapeHtml(isUrdu ? FIRM_CONTACT.hoursUr : FIRM_CONTACT.hoursEn)}</dd>
              </div>
              <div class="history-fact-row">
                <dt class="kicker kicker-forest">${isUrdu ? 'زبانیں' : 'Languages'}</dt>
                <dd class="body-md">${escapeHtml(isUrdu ? FIRM_CONTACT.languagesUr : FIRM_CONTACT.languagesEn)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="history-milestones reveal">
          ${milestones.map(([mark, title, desc]) => `
            <div class="history-milestone-col">
              <span class="history-milestone-mark font-mono tabular">${escapeHtml(mark)}</span>
              <h3 class="title-lg">${escapeHtml(title)}</h3>
              <p class="body-sm text-muted-light">${escapeHtml(desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="band bg-dark border-y-dark">
      <div class="container stack-xl">
        <div class="section-head" style="margin-bottom:0;">
          <div class="stack-sm reveal">
            <p class="kicker kicker-mint">${isUrdu ? '02 / پیشہ ورانہ اقدار' : '02 / Firm Values'}</p>
            <h2 class="display-md">${isUrdu ? 'ہر مشاورت کی رہنمائی کرنے والی اقدار۔' : 'Values that guide every consultation.'}</h2>
          </div>
          <p class="body-md text-muted-dark reveal" style="max-width:400px;">
            ${isUrdu
              ? '2023 سے منڈی بہاؤالدین، جہلم، کھاریاں اور پھالیہ میں انگریزی، اردو اور پنجابی میں خدمات۔'
              : 'Serving Mandi Bahauddin, Jhelum, Kharian, and Phalia since 2023 in English, Urdu, and Punjabi.'}
          </p>
        </div>
        <div class="grid-5">
          ${FIRM_VALUES.map((val) => `
            <div class="card-forest spotlight-card spotlight-dark card-pad reveal">
              <div class="stack-sm">
                <div class="icon-box icon-box-mint">${ICONS[val.icon]}</div>
                <p class="kicker kicker-mint tabular">${isUrdu ? `اصول ${escapeHtml(val.index)}` : `Value ${escapeHtml(val.index)}`}</p>
                <h3 class="title-lg">${escapeHtml(isUrdu ? val.titleUr : val.title)}</h3>
                <p class="body-sm text-muted-dark">${escapeHtml(isUrdu ? val.descriptionUr : val.description)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 03 / Chambers Team — Same Pinned Scroll-Driven Spotlight (NO hover, Names ONLY) -->
    ${renderPinnedTeamSection(lang, {
      kicker: isUrdu ? '03 / چیمبرز ٹیم' : '03 / Chambers Team',
      heading: isUrdu ? 'ایڈووکیٹ نواب حسن سپرا کی قیادت میں۔' : 'Led by Advocate Nawab Hassan Sipra.',
      showCta: true,
    })}

    ${renderCtaBand(lang, '06', false)}
  </main>`;
}

export function renderExpertisePage(lang) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);

  const navJump = isUrdu
    ? [
        ['civil', '01', 'دیوانی مقدمات'],
        ['criminal', '02', 'فوجداری مقدمات'],
        ['family', '03', 'عائلی معاملات'],
        ['corporate', '04', 'ٹیکس اور کارپوریٹ'],
      ]
    : [
        ['civil', '01', 'Civil Litigation'],
        ['criminal', '02', 'Criminal Litigation'],
        ['family', '03', 'Family Matters'],
        ['corporate', '04', 'Tax & Corporate'],
      ];

  const modules = [
    {
      id: 'civil',
      index: '01',
      surface: 'light',
      reversed: false,
      img: ASSETS.expertiseCivil,
      alt: isUrdu ? 'منڈی بہاؤالدین میں دیوانی مقدمات اور قانونی کتب' : 'Civil Litigation chambers and legal volumes in Mandi Bahauddin',
      kicker: isUrdu ? 'دیوانی مقدمات' : 'Civil Litigation',
      title: isUrdu ? 'جائیداد، معاہدے اور دیوانی چارہ جوئی' : 'Property, Contracts & Civil Remedies',
      statutes: isUrdu ? 'ضابطہ دیوانی · قانونِ تعمیلِ مختص' : 'CPC · Specific Relief Act',
      workflowLabel: isUrdu ? 'مقدمے کا طریقہ کار' : 'Litigation Pathway',
      courtLabel: isUrdu ? 'ضلعی عدالت اور ہائی کورٹ' : 'District & High Court',
      steps: isUrdu
        ? [['01', 'ملکیت کی جانچ'], ['02', 'حکمِ امتناعی'], ['03', 'شہادت و ٹرائل'], ['04', 'ڈگری و اپیل']]
        : [['01', 'Title Audit'], ['02', 'Stay & Injunction'], ['03', 'Evidence & Trial'], ['04', 'Decree & Appeal']],
      pillars: isUrdu
        ? [
            ['home', 'جائیداد اور ملکیت', 'استقراریہ دعوے، تقسیم اور حدود کے تحفظ کے مقدمات۔'],
            ['fileText', 'تعمیلِ مختص', 'فروخت کے معاہدوں اور کاروباری وعدوں کا نفاذ۔'],
            ['plus', 'حکمِ امتناعی', 'غیر قانونی بے دخلی روکنے کے لیے فوری عبوری ریلیف۔'],
            ['arrowRight', 'وصولی اور اپیلیں', 'مالی وصولی کے دعوے، نظرثانی اور ہائی کورٹ اپیلیں۔'],
          ]
        : [
            ['home', 'Property & Land Title', 'Declarations, partition suits, and boundary protection.'],
            ['fileText', 'Specific Performance', 'Enforcing sale agreements and contractual obligations.'],
            ['plus', 'Injunctions & Stay Orders', 'Urgent interim relief preventing unlawful dispossession.'],
            ['arrowRight', 'Recovery & Appeals', 'Financial recovery claims, revisions, and High Court appeals.'],
          ],
      lead: isUrdu ? 'چیمبرز سربراہ: ایڈووکیٹ نواب حسن سپرا' : 'Chambers Lead: Adv. Nawab Hassan Sipra',
      cta: isUrdu ? 'دیوانی معاملے پر مشورہ' : 'Discuss Civil Matter',
    },
    {
      id: 'criminal',
      index: '02',
      surface: 'forest',
      reversed: true,
      img: ASSETS.expertiseCriminal,
      alt: isUrdu ? 'فوجداری مقدمات کی فائلیں اور عدالتی وکالت' : 'Criminal Litigation case files and courtroom advocacy',
      kicker: isUrdu ? 'فوجداری مقدمات' : 'Criminal Litigation',
      title: isUrdu ? 'ضمانت، ٹرائل دفاع اور نظرثانی' : 'Bail, Trial Defense & Revisions',
      statutes: isUrdu ? 'تعزیراتِ پاکستان · ضابطہ فوجداری' : 'PPC · CrPC Bail Statutes',
      workflowLabel: isUrdu ? 'دفاع اور ضمانت کے مراحل' : 'Defense & Bail Pathway',
      courtLabel: isUrdu ? 'سیشن اور ہائی کورٹ' : 'Sessions & High Court',
      steps: isUrdu
        ? [['01', 'قبل از گرفتاری ضمانت'], ['02', 'بعد از گرفتاری ضمانت'], ['03', 'ٹرائل دفاع'], ['04', 'نظرثانی و اپیلیں']]
        : [['01', 'Pre-Arrest Bail'], ['02', 'Post-Arrest Bail'], ['03', 'Trial Defense'], ['04', 'Revisions & Appeals']],
      pillars: isUrdu
        ? [
            ['shieldCheck', 'ضمانت کی درخواستیں', 'حفاظتی قبل از گرفتاری اور بعد از گرفتاری ضمانت کی وکالت۔'],
            ['building', 'ٹرائل نمائندگی', 'جرح، شہادت کا جائزہ اور مضبوط دفاعی حکمتِ عملی۔'],
            ['fileText', 'اخراجِ ایف آئی آر اور رِٹس', 'غیر قانونی کارروائیوں کے خلاف آئینی چارہ جوئی۔'],
            ['trending', 'اپیلیٹ دفاع', 'فوجداری نظرثانی، معطلیِ سزا اور اپیلوں کی پیروی۔'],
          ]
        : [
            ['shieldCheck', 'Bail Petitions', 'Urgent protective pre-arrest and post-arrest bail advocacy.'],
            ['building', 'Trial Representation', 'Cross-examination, evidentiary challenges, and defense strategy.'],
            ['fileText', 'FIR Quashment & Writs', 'Constitutional remedies against unlawful proceedings.'],
            ['trending', 'Appellate Defense', 'Criminal revisions, suspension of sentence, and appeals.'],
          ],
      lead: isUrdu ? 'الاثر لاء فرم چیمبرز' : 'Al-Asar Law Firm Chambers',
      cta: isUrdu ? 'فوجداری دفاع پر مشورہ' : 'Discuss Criminal Defense',
    },
    {
      id: 'family',
      index: '03',
      surface: 'beige',
      reversed: false,
      img: ASSETS.expertiseFamily,
      alt: isUrdu ? 'الاثر لاء فرم کا نجی عائلی مشاورتی چیمبر' : 'Private family law consultation chambers at Al-Asar Law Firm',
      kicker: isUrdu ? 'عائلی معاملات' : 'Family Matters',
      title: isUrdu ? 'حضانت، نان نفقہ اور تنسیخِ نکاح' : 'Custody, Maintenance & Dissolution',
      statutes: isUrdu ? 'فیملی کورٹس ایکٹ · مسلم عائلی قوانین' : 'Family Courts Act · MFLO',
      workflowLabel: isUrdu ? 'فیملی کورٹ حل کے مراحل' : 'Resolution Pathway',
      courtLabel: isUrdu ? 'رازدارانہ مشاورت' : 'Confidential Counsel',
      steps: isUrdu
        ? [['01', 'نجی سماعت'], ['02', 'ابتدائی مصالحت'], ['03', 'سرپرستی و حضانت'], ['04', 'ڈگری پر عملدرآمد']]
        : [['01', 'Private Intake'], ['02', 'Pre-Trial Conciliation'], ['03', 'Guardianship'], ['04', 'Decree Execution']],
      pillars: isUrdu
        ? [
            ['heart', 'بچوں کی حضانت اور ملاقات', 'بچوں کی فلاح کو مقدم رکھتے ہوئے سرپرستی کی درخواستیں۔'],
            ['fileText', 'خلع اور تنسیخِ نکاح', 'وقار اور رازداری کے ساتھ تنسیخِ نکاح کی نمائندگی۔'],
            ['scale', 'حق مہر اور نان نفقہ', 'حق مہر، سامانِ جہیز اور مستقل نان نفقہ کی وصولی۔'],
            ['plus', 'جانشینی سرٹیفکیٹس', 'وراثتی اعلانات اور خاندانی ترکے کے معاملات۔'],
          ]
        : [
            ['heart', 'Child Custody & Visitation', 'Guardianship petitions prioritizing child welfare and access.'],
            ['fileText', 'Khula & Dissolution', 'Dignified representation in marriage dissolution suits.'],
            ['scale', 'Dower & Maintenance', 'Recovery of Haq Mehr, dowry articles, and ongoing support.'],
            ['plus', 'Succession Certificates', 'Heirship declarations and family estate administration.'],
          ],
      lead: isUrdu ? 'الاثر لاء فرم چیمبرز' : 'Al-Asar Law Firm Chambers',
      cta: isUrdu ? 'عائلی معاملے پر مشورہ' : 'Discuss Family Matter',
    },
    {
      id: 'corporate',
      index: '04',
      surface: 'dark',
      reversed: true,
      img: ASSETS.expertiseCorporate,
      alt: isUrdu ? 'ٹیکس اور کارپوریٹ قانونی دستاویزات کا دفتر' : 'Tax and Corporate Law documentation and compliance workspace',
      kicker: isUrdu ? 'ٹیکس اور کارپوریٹ' : 'Tax & Corporate',
      title: isUrdu ? 'کاروباری تشکیل اور قانونی تعمیل' : 'Business Structuring & Compliance',
      statutes: isUrdu ? 'کمپنیز ایکٹ · انکم ٹیکس آرڈیننس 2001' : 'Companies Act · ITO 2001',
      workflowLabel: isUrdu ? 'کارپوریٹ اور ٹیکس فریم ورک' : 'Advisory Pathway',
      courtLabel: isUrdu ? 'ایس ای سی پی · ایف بی آر' : 'SECP · FBR Compliance',
      steps: isUrdu
        ? [['01', 'رجسٹریشن'], ['02', 'معاہدے'], ['03', 'ٹیکس گوشوارے'], ['04', 'مشاورت']]
        : [['01', 'Incorporation'], ['02', 'Contracts'], ['03', 'Tax Filings'], ['04', 'Advisory']],
      pillars: isUrdu
        ? [
            ['fileText', 'تجارتی معاہدے', 'شراکت داری کے معاہدے، سپلائی کنٹریکٹس اور کرایہ نامے۔'],
            ['building', 'کاروباری رجسٹریشن', 'کمپنی/فرم کی رجسٹریشن اور کارپوریٹ دستاویزات۔'],
            ['trending', 'ٹیکس تعمیل اور نوٹسز', 'انکم ٹیکس ریٹرنز، قانونی جوابات اور اسسمنٹ اپیلیں۔'],
            ['clock', 'ریگولیٹری مشاورت', 'کاروباری خطرات کا جائزہ اور قانونی جانچ پڑتال۔'],
          ]
        : [
            ['fileText', 'Commercial Agreements', 'Partnership deeds, vendor contracts, and commercial leases.'],
            ['building', 'Business Registration', 'Company formation, firm registration, and governance records.'],
            ['trending', 'Tax Compliance & Notices', 'Income tax returns, statutory replies, and assessment appeals.'],
            ['clock', 'Regulatory Advisory', 'Ongoing legal risk review and statutory due diligence.'],
          ],
      lead: isUrdu ? 'الاثر لاء فرم چیمبرز' : 'Al-Asar Law Firm Chambers',
      cta: isUrdu ? 'کارپوریٹ معاملے پر مشورہ' : 'Discuss Corporate Matter',
    },
  ];

  const renderChapter = (mod) => {
    const isDark = mod.surface === 'forest' || mod.surface === 'dark';
    const bandCls =
      mod.surface === 'forest'
        ? 'bg-forest'
        : mod.surface === 'dark'
          ? 'bg-dark'
          : mod.surface === 'beige'
            ? 'bg-beige'
            : 'bg-offwhite';

    return `
      <section id="${escapeHtml(mod.id)}" class="exp-chapter ${bandCls}">
        <div class="container stack-xl">
          <div class="exp-chapter-head reveal${isDark ? ' is-dark' : ''}">
            <div class="exp-chapter-title-group">
              <span class="exp-chapter-num font-mono tabular" aria-hidden="true">${escapeHtml(mod.index)}</span>
              <div class="stack-sm">
                <p class="kicker ${isDark ? 'kicker-mint' : 'kicker-forest'}">${escapeHtml(mod.kicker)}</p>
                <h2 class="display-md text-balance">${escapeHtml(mod.title)}</h2>
              </div>
            </div>
            <div class="exp-chapter-meta">
              <span class="label-sm ${isDark ? 'text-muted-dark' : 'kicker-muted'}">${escapeHtml(mod.courtLabel)}</span>
              <span class="label-sm ${isDark ? 'kicker-mint' : 'kicker-forest'}">${escapeHtml(mod.statutes)}</span>
            </div>
          </div>

          <div class="exp-chapter-grid${mod.reversed ? ' is-reversed' : ''}">
            <figure class="exp-photo-wrap reveal">
              <div class="safe-img-frame exp-photo-frame">
                ${safeImageHtml({ src: mod.img, alt: mod.alt })}
              </div>
              <figcaption class="exp-photo-caption label-sm ${isDark ? 'text-muted-dark' : 'kicker-muted'}">
                <span>${escapeHtml(mod.lead)}</span>
                <span class="font-mono">${escapeHtml(mod.index)} / 04</span>
              </figcaption>
            </figure>

            <div class="exp-content-col stack-lg reveal">
              <div class="exp-scope-list${isDark ? ' is-dark' : ''}">
                ${mod.pillars.map(([iconKey, pTitle, pDesc]) => `
                  <div class="exp-scope-item">
                    <span class="exp-scope-icon ${isDark ? 'is-dark' : ''}">${ICONS[iconKey]}</span>
                    <div class="exp-scope-text">
                      <h3 class="title-lg">${escapeHtml(pTitle)}</h3>
                      <p class="body-md ${isDark ? 'text-muted-dark' : 'text-muted-light'}">${escapeHtml(pDesc)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="exp-process-wrap${isDark ? ' is-dark' : ''}">
                <p class="kicker ${isDark ? 'kicker-mint' : 'kicker-forest'}">${escapeHtml(mod.workflowLabel)}</p>
                <ol class="exp-process-rail">
                  ${mod.steps.map(([num, name]) => `
                    <li class="exp-process-step">
                      <span class="exp-process-num font-mono tabular">${escapeHtml(num)}</span>
                      <span class="exp-process-label">${escapeHtml(name)}</span>
                    </li>
                  `).join('')}
                </ol>
              </div>

              <div>
                <button type="button" data-nav="contact" class="btn ${isDark ? 'btn-mint' : 'btn-dark'}">
                  <span>${escapeHtml(mod.cta)}</span>
                  <span class="hover-arrow" aria-hidden="true">${arrow}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  return `<main>
    <!-- Full-Width Unique WebP Banner: bannerExpertise -->
    <section class="hero-banner hero-banner-wide border-b-dark">
      <div class="hero-bg" data-parallax="hero" aria-hidden="true">
        ${safeImageHtml({ src: ASSETS.bannerExpertise, alt: isUrdu ? 'کلاسیکی لاء لائبریری اور قانونی کتب' : 'Classic law library with dark green bookshelves and warm brass lamps', ariaHidden: true, priority: true })}
      </div>
      <div class="hero-scrim-side" aria-hidden="true"></div>
      <div class="banner-shell">
        <div class="hero-content hero-enter stack-lg">
          <p class="kicker kicker-mint reveal hero-d1">${isUrdu ? '03 / قانونی مہارت · منڈی بہاؤالدین' : '03 / Expertise · Mandi Bahauddin'}</p>
          <h1 class="display-xl reveal hero-d2">${isUrdu ? 'چار شعبے۔ واضح سمت۔' : 'Four areas. Clear direction.'}</h1>
          <p class="body-lg text-muted-dark reveal hero-d3" style="max-width:600px;">
            ${isUrdu
              ? 'منڈی بہاؤالدین، پھالیہ، کھاریاں اور جہلم میں منظم عدالتی وکالت اور قانونی مشاورت۔'
              : 'Focused courtroom advocacy and practical legal advisory across Mandi Bahauddin, Phalia, Kharian, and Jhelum.'}
          </p>
        </div>
      </div>
    </section>

    <!-- Minimal Hairline Jump Bar (replaces bulky Disciplines boxes) -->
    <nav class="exp-jump-bar" aria-label="${isUrdu ? 'شعبہ جات فہرست' : 'Practice area navigation'}">
      <div class="container exp-jump-inner">
        ${navJump.map(([id, num, title]) => `
          <button type="button" data-scroll="#${id}" class="exp-jump-link">
            <span class="font-mono tabular exp-jump-num">${escapeHtml(num)}</span>
            <span class="exp-jump-title">${escapeHtml(title)}</span>
          </button>
        `).join('')}
      </div>
    </nav>

    ${modules.map(renderChapter).join('')}

    ${renderCtaBand(lang, '06', false)}
  </main>`;
}

export function renderTeamPage(lang) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);
  const m = PRINCIPAL_ADVOCATE;
  const fullTitle = isUrdu ? m.fullTitleUr : m.fullTitle;
  const areas = isUrdu ? m.areasUr : m.areas;

  return `<main>
    <!-- Full-Width Unique WebP Banner: bannerTeam -->
    <section class="hero-banner hero-banner-wide border-b-dark">
      <div class="hero-bg" data-parallax="hero" aria-hidden="true">
        ${safeImageHtml({ src: ASSETS.bannerTeam, alt: isUrdu ? 'الاثر لاء فرم کا مشاورتی کمرہ' : 'Quiet forest-green paneled law chambers conference room', ariaHidden: true, priority: true })}
      </div>
      <div class="hero-scrim-side" aria-hidden="true"></div>
      <div class="banner-shell">
        <div class="hero-content hero-enter stack-lg">
          <p class="kicker kicker-mint reveal hero-d1">${isUrdu ? '04 / قانونی ٹیم' : '04 / Team'}</p>
          <h1 class="display-xl reveal hero-d2">${isUrdu ? 'ہماری ٹیم سے ملیں۔' : 'Meet the team.'}</h1>
          <p class="body-lg text-muted-dark reveal hero-d3" style="max-width:620px;">
            ${isUrdu
              ? 'آفس 396، ڈسٹرکٹ کورٹس منڈی بہاؤالدین میں ایڈووکیٹ نواب حسن سپرا کی قیادت میں الاثر لاء فرم۔'
              : 'Al-Asar Law Firm at Office 396, District Courts, Mandi Bahauddin, led by Advocate Nawab Hassan Sipra.'}
          </p>
        </div>
      </div>
    </section>

    <!-- Principal Advocate Profile — Redesigned Editorial Monograph Spread (NO basic card box) -->
    <section class="band bg-offwhite border-b-light">
      <div class="container">
        <div class="principal-monograph">
          <figure class="principal-portrait-stage reveal">
            <div class="principal-backplate" aria-hidden="true"></div>
            <div class="principal-photo-frame safe-img-frame">
              ${safeImageHtml({ src: m.image, alt: fullTitle, objTop: true })}
            </div>
            <figcaption class="principal-plate-cap">
              <span class="kicker kicker-forest">${escapeHtml(isUrdu ? m.badgeTextUr : m.badgeText)}</span>
              <span class="font-mono label-sm kicker-muted">${escapeHtml(isUrdu ? m.locationTagUr : m.locationTag)}</span>
            </figcaption>
          </figure>

          <div class="principal-editorial-col stack-lg reveal">
            <div class="stack-sm">
              <p class="kicker kicker-forest">${isUrdu ? 'پرنسپل ایڈووکیٹ · ' : 'Principal Advocate · '}${escapeHtml(isUrdu ? m.roleUr : m.role)}</p>
              <h2 class="principal-name">${escapeHtml(fullTitle)}</h2>
            </div>

            <div class="rule-draw rule-mid rule-forest"></div>

            <p class="principal-bio">${escapeHtml(isUrdu ? m.bioUr : m.bio)}</p>

            <dl class="principal-dossier-ledger">
              <div class="principal-dossier-row">
                <dt class="kicker kicker-forest">${isUrdu ? 'تعلیمی پس منظر' : 'Education'}</dt>
                <dd class="body-md">${escapeHtml(isUrdu ? m.educationUr : m.education)}</dd>
              </div>
              <div class="principal-dossier-row">
                <dt class="kicker kicker-forest">${isUrdu ? 'بار کونسل اندراج' : 'Bar Admissions'}</dt>
                <dd class="body-md">${escapeHtml(isUrdu ? m.admissionsUr : m.admissions)}</dd>
              </div>
              <div class="principal-dossier-row">
                <dt class="kicker kicker-forest">${isUrdu ? 'مہارت کے شعبے' : 'Practice Focus'}</dt>
                <dd class="principal-focus-list">
                  ${areas.map((a) => `<span>${escapeHtml(a)}</span>`).join('<span aria-hidden="true" class="principal-focus-dot">·</span>')}
                </dd>
              </div>
            </dl>

            <div class="principal-actions">
              <div class="btn-row">
                <a href="${escapeHtml(FIRM_CONTACT.phoneHref)}" class="btn btn-dark" dir="ltr">${escapeHtml(isUrdu ? m.callLabelUr : m.callLabel)}</a>
                <a href="${escapeHtml(FIRM_CONTACT.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-mint btn-mint-alt">
                  <span>${isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
                </a>
              </div>
              <div style="display:flex;gap:8px;">
                ${['linkedin', 'facebook', 'instagram'].map((net) => {
                  const label = isUrdu
                    ? net === 'linkedin' ? 'لنکڈ ان' : net === 'facebook' ? 'فیس بک' : 'انسٹاگرام'
                    : net[0].toUpperCase() + net.slice(1);
                  const body = isUrdu
                    ? `آفس 396، ڈسٹرکٹ کورٹس منڈی بہاؤالدین میں ${fullTitle} سے براہ راست رابطے یا مشاورت کے وقت کے لیے ${FIRM_CONTACT.phoneDisplay} پر کال یا واٹس ایپ کریں۔`
                    : `To reach ${m.fullTitle} directly for legal representation or chamber scheduling at Office 396, District Courts Mandi Bahauddin, call ${FIRM_CONTACT.phoneSpaced} or connect via WhatsApp.`;
                  return `<button type="button" class="social-sq-btn" aria-label="${escapeHtml(label)} — ${escapeHtml(fullTitle)}" data-modal-kicker="${isUrdu ? 'ایڈووکیٹ سے رابطہ' : 'Advocate Contact'}" data-modal-title="${escapeHtml(label)} — ${escapeHtml(fullTitle)}" data-modal-body="${escapeHtml(body)}">${ICONS[net]}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Team Members — Same Pinned Scroll-Driven Spotlight (NO hover, Names ONLY) -->
    ${renderPinnedTeamSection(lang, {
      kicker: isUrdu ? 'چیمبرز ٹیم' : 'Chambers Team',
      heading: isUrdu ? 'ٹیم کے اراکین۔' : 'Team Members.',
      showCta: false,
    })}

    ${renderCtaBand(lang, '06', false)}
  </main>`;
}

export function renderCredentialsPage(lang) {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);

  const standings = isUrdu
    ? [
        ['01', 'صوبائی بار', 'پنجاب بار کونسل'],
        ['02', 'اعلیٰ عدالتی فورم', 'لاہور ہائی کورٹ'],
        ['03', 'مقامی چیمبرز', 'ڈسٹرکٹ بار منڈی بہاؤالدین'],
      ]
    : [
        ['01', 'Provincial Bar', 'Punjab Bar Council'],
        ['02', 'Appellate Forum', 'Lahore High Court'],
        ['03', 'Local Chambers', 'District Bar Mandi Bahauddin'],
      ];

  return `<main>
    <!-- Full-Width Unique WebP Banner: bannerCredentials -->
    <section class="hero-banner hero-banner-wide border-b-dark">
      <div class="hero-bg" data-parallax="hero" aria-hidden="true">
        ${safeImageHtml({ src: ASSETS.bannerCredentials, alt: isUrdu ? 'مہر بند تاریخی قانونی آرکائیو فائلیں' : 'Rows of wax-sealed heritage dark green legal archive folios', ariaHidden: true, priority: true })}
      </div>
      <div class="hero-scrim-side" aria-hidden="true"></div>
      <div class="banner-shell">
        <div class="hero-content hero-enter stack-lg">
          <p class="kicker kicker-mint reveal hero-d1">${isUrdu ? '05 / اسناد اور پیشہ ورانہ حیثیت' : '05 / Credentials & Standing'}</p>
          <h1 class="display-xl text-balance reveal hero-d2" style="max-width:920px;">
            ${isUrdu ? 'مصدقہ حیثیت۔ ذمہ داری کی بنیاد پر۔' : 'Verified standing. Built on accountability.'}
          </h1>
          <p class="body-lg text-muted-dark reveal hero-d3" style="max-width:620px;">
            ${isUrdu
              ? 'منڈی بہاؤالدین میں الاثر لاء فرم کے تحت بار کونسل اندراج اور چیمبرز ریکارڈز کی تفصیلات۔'
              : 'Official bar enrollments, court permissions, and chambers standing records maintained by Al-Asar Law Firm in Mandi Bahauddin.'}
          </p>
        </div>
        <div class="banner-datum-strip banner-datum-3 reveal hero-d4">
          ${standings.map(([num, lbl, val]) => `
            <div class="banner-datum-cell">
              <span class="kicker kicker-mint font-mono tabular">${escapeHtml(num)} · ${escapeHtml(lbl)}</span>
              <span class="banner-datum-val">${escapeHtml(val)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="band bg-offwhite">
      <div class="container stack-xl">
        <div class="section-head" style="margin-bottom:0;">
          <div class="stack-sm reveal">
            <p class="kicker kicker-forest">${isUrdu ? 'چیمبرز آرکائیو' : 'Chambers Archive'}</p>
            <h2 class="display-md">${isUrdu ? 'سرکاری اندراج اور پریکٹس ریکارڈز۔' : 'Official Enrollment & Practice Records.'}</h2>
          </div>
          <p class="body-md text-muted-light reveal" style="max-width:420px;">
            ${isUrdu
              ? 'سرکاری اسناد کی تصاویر صرف وکیل کی اجازت سے اور ذاتی شناختی تفصیلات کے تحفظ کے ساتھ شائع کی جاتی ہیں۔'
              : 'Official certificate scans are published only with advocate approval and with private identification details removed.'}
          </p>
        </div>

        <div class="grid-12" style="gap:24px;">
          <article class="col-span-7 card-light spotlight-card spotlight-light reveal" style="overflow:hidden;">
            <!-- Unique image: credentialsArchiveFolio -->
            <div class="module-media" style="min-height:230px;">
              ${safeImageHtml({ src: ASSETS.credentialsArchiveFolio, alt: isUrdu ? 'بار کونسل اندراجی ریکارڈ کا علامتی عکس' : 'Archival legal folio representing bar enrollment records' })}
              <div class="module-media-scrim" aria-hidden="true"></div>
              <div class="module-media-overlay" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                <span class="kicker kicker-mint">${isUrdu ? 'شمار 01 · بنیادی لائسنس' : 'Fig. 01 · Primary License'}</span>
                <span class="label-sm" style="color:var(--pure-white);">${isUrdu ? 'منظوری درکار' : 'Approval Required'}</span>
              </div>
            </div>
            <div class="card-pad card-pad-lg stack-md" style="flex:1;">
              <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start;">
                <div>
                  <h3 class="headline-md">${isUrdu ? 'پنجاب بار کونسل اور حیثیتی نوٹس' : 'Punjab Bar Council & Standing Notice'}</h3>
                  <p class="label-sm kicker-forest" style="margin-top:4px;">${isUrdu ? 'ایڈووکیٹ نواب حسن سپرا · پریکٹس 2023 سے' : 'Advocate Nawab Hassan Sipra · Practising since 2023'}</p>
                </div>
                ${pillarMarkSvg('brand-mark')}
              </div>
              <p class="body-md text-muted-light">
                ${isUrdu
                  ? 'وکیل کی جانب سے فراہم کردہ تصدیق شدہ اسناد ذاتی شناختی تفصیلات کے بغیر یہاں شائع کی جائیں گی۔ سرکاری تصدیق کے لیے دفتری اوقات میں آفس 396 سے رابطہ کریں۔'
                  : 'Verified enrolment certificate images supplied by the advocate will be displayed here with private identification details redacted. Contact Office 396 during court hours for official verification requests.'}
              </p>
            </div>
            <div class="card-foot-dark">
              <span class="label-sm" style="color:var(--mint);">${isUrdu ? 'تصدیق شدہ اپ لوڈ کے منتظر' : 'Pending Verification Upload'}</span>
              <button type="button" class="btn btn-mint" data-modal-kicker="${isUrdu ? 'دستاویز کا جائزہ' : 'Document Preview'}" data-modal-title="${isUrdu ? 'بار کونسل اندراج اور پیشہ ورانہ حیثیت' : 'Bar Council Enrollment & Standing'}" data-modal-body="${isUrdu ? 'وکیل صاحب کی جانب سے فراہم کردہ تصدیق شدہ اسناد ذاتی شناختی تفصیلات کے بغیر یہاں شائع کی جائیں گی۔ سرکاری تصدیق کے لیے آفس 396 سے رابطہ کریں۔' : 'Verified enrolment certificates supplied by the advocate will be published here with private identification details removed. Contact Office 396 during court hours for official verification requests.'}">
                <span>${isUrdu ? 'نوٹس دیکھیں' : 'View notice'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
              </button>
            </div>
          </article>

          <div class="col-span-5" style="display:flex;flex-direction:column;gap:24px;">
            <article class="card-dark spotlight-card spotlight-dark reveal">
              <div class="card-pad stack-sm">
                <p class="kicker kicker-mint">${isUrdu ? 'شمار 02 · چیمبرز کی حیثیت' : 'Fig. 02 · Chambers Standing'}</p>
                <h3 class="headline-sm">${isUrdu ? 'آفس 396 · ڈسٹرکٹ کورٹس منڈی بہاؤالدین' : 'Office 396 · District Courts Mandi Bahauddin'}</h3>
                <p class="body-sm text-muted-dark">
                  ${isUrdu
                    ? 'لائرز منی کلب کے قریب منڈی بہاؤالدین، جہلم، کھاریاں اور پھالیہ میں روزانہ عدالتی خدمات۔'
                    : 'Located near Lawyers Mini Club serving daily appearances across Mandi Bahauddin, Jhelum, Kharian, and Phalia.'}
                </p>
              </div>
              <div class="card-foot-dark">
                <span class="label-sm" style="color:var(--mint);">${isUrdu ? 'مقامی چیمبرز' : 'Local Chambers'}</span>
                <button type="button" class="link-draw" style="color:var(--pure-white);" data-modal-kicker="${isUrdu ? 'دستاویز کا جائزہ' : 'Document Preview'}" data-modal-title="${isUrdu ? 'آفس 396 · ڈسٹرکٹ کورٹس منڈی بہاؤالدین' : 'Office 396 · District Courts Mandi Bahauddin'}" data-modal-body="${isUrdu ? FIRM_CONTACT.addressUr + ' ' + FIRM_CONTACT.hoursUr : 'Office 396, District Courts, near Lawyers Mini Club, Mandi Bahauddin, Pakistan. Open Monday–Saturday, 9 AM–4 PM (Sunday closed).'}">
                  <span>${isUrdu ? 'تفصیل دیکھیں' : 'View details'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
                </button>
              </div>
            </article>

            <article class="card-light spotlight-card spotlight-light reveal">
              <div class="card-pad stack-sm">
                <p class="kicker kicker-forest">${isUrdu ? 'شمار 03 · کاروباری پریکٹس' : 'Fig. 03 · Commercial Practice'}</p>
                <h3 class="headline-sm">${isUrdu ? 'ٹیکس اور کارپوریٹ قانونی خدمات' : 'Tax & Corporate Legal Practice'}</h3>
                <p class="body-sm text-muted-light">
                  ${isUrdu
                    ? 'مقامی کاروباروں کے لیے تجارتی معاہدے، شراکت داری دستاویزات اور ٹیکس تعمیل میں رہنمائی۔'
                    : 'Commercial agreement drafting, partnership documentation, and general tax compliance guidance for local enterprises.'}
                </p>
              </div>
              <div class="card-foot-light">
                <span class="label-sm kicker-forest">${isUrdu ? 'مشاورت' : 'Advisory'}</span>
                <button type="button" class="link-draw" style="color:var(--forest-green);" data-modal-kicker="${isUrdu ? 'دستاویز کا جائزہ' : 'Document Preview'}" data-modal-title="${isUrdu ? 'ٹیکس اور کارپوریٹ قانونی خدمات' : 'Tax & Corporate Legal Practice'}" data-modal-body="${isUrdu ? 'تجارتی معاہدوں، شراکت داری کے دستاویزات اور عمومی ٹیکس تعمیل کے لیے عملی رہنمائی۔ دائرہ کار کا تعین ابتدائی چیمبرز جائزے پر کیا جاتا ہے۔' : 'Practical advisory covering commercial agreements, partnership documentation, and general tax compliance matters. Scope is confirmed upon initial chambers assessment.'}">
                  <span>${isUrdu ? 'تفصیل دیکھیں' : 'View details'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
                </button>
              </div>
            </article>
          </div>
        </div>

        <div class="card-dark card-pad card-pad-lg reveal">
          <div class="jurisdiction-strip">
            <div class="stack-sm">
              <p class="kicker kicker-mint">${isUrdu ? 'فورم 01' : 'Forum 01'}</p>
              <h3 class="title-lg">${isUrdu ? 'ڈسٹرکٹ اینڈ سیشن کورٹس' : 'District & Sessions Courts'}</h3>
              <p class="body-sm text-muted-dark">${isUrdu ? 'دیوانی دعوے، حکمِ امتناعی، تعمیلِ مختص، فوجداری ضمانت اور ٹرائل دفاع۔' : 'Civil suits, injunctions, specific performance, and criminal bail & trial defense.'}</p>
            </div>
            <div class="stack-sm">
              <p class="kicker kicker-mint">${isUrdu ? 'فورم 02' : 'Forum 02'}</p>
              <h3 class="title-lg">${isUrdu ? 'اپیلیٹ فورمز' : 'Appellate Forums'}</h3>
              <p class="body-sm text-muted-dark">${isUrdu ? 'چیمبرز کے ذریعے نظرثانی، اپیلیں اور قانونی چارہ جوئی۔' : 'Revisions, appeals, and statutory remedies coordinated through chambers.'}</p>
            </div>
            <div class="stack-sm">
              <p class="kicker kicker-mint">${isUrdu ? 'فورم 03' : 'Forum 03'}</p>
              <h3 class="title-lg">${isUrdu ? 'فیملی، ریونیو اور ٹیکس' : 'Family, Revenue & Tax'}</h3>
              <p class="body-sm text-muted-dark">${isUrdu ? 'حضانت، نان نفقہ، اراضی انتقال رہنمائی اور کارپوریٹ ٹیکس تعمیل۔' : 'Custody, maintenance, land mutation guidance, and corporate-tax compliance.'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderCtaBand(lang, '06', false)}
  </main>`;
}

export function renderInsightsPage(lang, activeFilter = 'all') {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);

  const filters = isUrdu
    ? [
        ['all', 'تمام مضامین'],
        ['property', 'قانونِ جائیداد'],
        ['criminal', 'ضابطہ فوجداری'],
        ['family', 'عائلی قانون'],
        ['corporate', 'کارپوریٹ اور ٹیکس'],
      ]
    : [
        ['all', 'All Briefings'],
        ['property', 'Property Law'],
        ['criminal', 'Criminal Procedure'],
        ['family', 'Family Law'],
        ['corporate', 'Corporate & Tax'],
      ];

  const featured = INSIGHT_ARTICLES.find((a) => a.featured);
  const secondary = INSIGHT_ARTICLES.filter((a) => !a.featured);
  const showFeatured = featured && (activeFilter === 'all' || featured.category === activeFilter);
  const visibleSecondary = secondary.filter((a) => activeFilter === 'all' || a.category === activeFilter);

  return `<main>
    <section class="band-compact bg-forest border-b-dark">
      <div class="container stack-lg">
        <div class="stack-md hero-enter">
          <p class="kicker kicker-mint reveal hero-d1">${isUrdu ? '06 / قانونی مضامین · منڈی بہاؤالدین' : '06 / Legal Insights · Mandi Bahauddin'}</p>
          <h1 class="display-xl text-balance reveal hero-d2" style="max-width:860px;">
            ${isUrdu ? 'ہمارے چیمبرز سے قانونی تجزیے اور رہنمائی۔' : 'Editorial perspectives from our chambers.'}
          </h1>
          <p class="body-lg text-muted-dark reveal hero-d3">
            ${isUrdu
              ? 'جائیداد کی دستاویزات، فوجداری طریقہ کار، عائلی عدالتوں اور کارپوریٹ تعمیل پر سادہ اور واضح مضامین۔'
              : 'Plain-spoken legal briefings on property documentation, criminal procedure, family court remedies, and corporate compliance.'}
          </p>
        </div>
        <div class="filter-bar" role="group" aria-label="${isUrdu ? 'موضوع کے مطابق فلٹر کریں' : 'Filter articles by practice area'}">
          ${filters.map(([id, label]) => `
            <button type="button" data-insight-filter="${id}" aria-pressed="${activeFilter === id ? 'true' : 'false'}" class="filter-btn ${activeFilter === id ? 'is-active' : ''}">${escapeHtml(label)}</button>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="band bg-offwhite">
      <div class="container stack-xl">
        ${showFeatured ? `
          <article class="card-light spotlight-card spotlight-light insight-card-hover reveal" style="overflow:hidden;">
            <div class="grid-12" style="gap:0;">
              <!-- Unique image: insightsPropertyRecords -->
              <div class="col-span-7 insight-featured-media safe-img-frame">
                ${safeImageHtml({ src: featured.image, alt: isUrdu ? featured.titleUr : featured.title })}
              </div>
              <div class="col-span-5 card-pad card-pad-lg" style="display:flex;flex-direction:column;justify-content:space-between;gap:24px;">
                <div class="stack-sm">
                  <div class="meta-inline label-sm kicker-forest">
                    <span>${escapeHtml(isUrdu ? featured.kickerUr : featured.kicker)}</span>
                    <span aria-hidden="true">·</span>
                    <time datetime="${escapeHtml(featured.publishedDate)}">${escapeHtml(featured.publishedDate)}</time>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(isUrdu ? featured.readTimeUr : featured.readTime)}</span>
                  </div>
                  <h2 class="headline-lg insight-title">${escapeHtml(isUrdu ? featured.titleUr : featured.title)}</h2>
                  <p class="body-md text-muted-light">${escapeHtml(isUrdu ? featured.excerptUr : featured.excerpt)}</p>
                  <div class="card-offwhite" style="padding:14px;margin-top:8px;">
                    <p class="label-sm kicker-forest">${escapeHtml(isUrdu ? featured.reviewStatusUr : featured.reviewStatus)}</p>
                    <p class="body-sm" style="margin-top:4px;">${escapeHtml(isUrdu ? featured.takeawayUr : featured.takeaway)}</p>
                  </div>
                </div>
                <div style="padding-top:16px;border-top:1px solid var(--light-outline-variant);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <p class="label-sm kicker-muted">${isUrdu ? 'تحریر' : 'Author'}</p>
                    <p class="title-md">${escapeHtml(isUrdu ? featured.authorUr : featured.author)}</p>
                  </div>
                  <button type="button" class="btn btn-dark" data-article-id="${escapeHtml(featured.id)}">
                    <span>${isUrdu ? 'مضمون پڑھیں' : 'Read briefing'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ` : ''}

        ${visibleSecondary.length ? `
          <div class="stack-md">
            <div class="meta-inline" style="justify-content:space-between;">
              <p class="kicker kicker-forest">${isUrdu ? 'فہرستِ مضامین / چیمبرز رہنمائی' : 'Editorial Index / Chambers Briefings'}</p>
              <span class="label-sm kicker-muted">${isUrdu ? 'سادہ قانونی نکات' : 'Plain-Spoken Guides'}</span>
            </div>
            <div class="rule-draw rule-light"></div>
            <div class="grid-3">
              ${visibleSecondary.map((a) => `
                <article class="card-light spotlight-card spotlight-light insight-card-hover reveal" style="overflow:hidden;">
                  <div>
                    <!-- Typographic header (zero repeated images) -->
                    <div class="insight-typo-band">
                      <span class="kicker kicker-mint">${escapeHtml(isUrdu ? a.kickerUr : a.kicker)}</span>
                      <span class="insight-typo-num">${escapeHtml(a.index)}</span>
                    </div>
                    <div class="card-pad stack-sm">
                      <p class="meta-inline label-sm kicker-forest">
                        <time datetime="${escapeHtml(a.publishedDate)}">${escapeHtml(a.publishedDate)}</time>
                        <span aria-hidden="true">·</span>
                        <span>${escapeHtml(isUrdu ? a.readTimeUr : a.readTime)}</span>
                      </p>
                      <h3 class="headline-sm insight-title">${escapeHtml(isUrdu ? a.titleUr : a.title)}</h3>
                      <p class="body-sm text-muted-light">${escapeHtml(isUrdu ? a.excerptUr : a.excerpt)}</p>
                    </div>
                  </div>
                  <div class="card-foot-light">
                    <span class="label-sm kicker-muted">${escapeHtml(isUrdu ? a.authorUr : a.author)}</span>
                    <button type="button" class="link-draw" style="color:var(--forest-green);" data-article-id="${escapeHtml(a.id)}">
                      <span>${isUrdu ? 'مضمون پڑھیں' : 'Read briefing'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
                    </button>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </section>

    ${renderCtaBand(lang, '07', false)}
  </main>`;
}

export function renderContactPage(selectedMatter = 'civil', lang = 'en') {
  const isUrdu = lang === 'ur';
  const arrow = arrowFor(lang);
  const activePrep = MATTER_PREP_DATA[selectedMatter] || MATTER_PREP_DATA.civil;
  const matterKeys = ['civil', 'criminal', 'family', 'corporate'];
  const prepItems = isUrdu ? activePrep.itemsUr : activePrep.items;

  const steps = isUrdu
    ? [
        ['01', 'مختصر جائزہ بھیجیں', 'متعلقہ شعبہ منتخب کر کے مختصر عمومی پیغام بھیجیں—آن لائن خفیہ دستاویزات ضروری نہیں۔'],
        ['02', 'ملاقات کا وقت', 'دفتری اوقات (پیر تا ہفتہ، صبح 9 تا شام 4 بجے) میں مشاورت کا وقت طے کیا جاتا ہے۔'],
        ['03', 'بالشافہ جائزہ', 'آفس 396 میں انگریزی، اردو یا پنجابی میں رازدارانہ گفتگو کریں۔ کسی نتیجے کی ضمانت نہیں دی جاتی۔'],
      ]
    : [
        ['01', 'Share a Brief Overview', 'Select a category and send a short general enquiry—no confidential documents needed online.'],
        ['02', 'Chambers Scheduling', 'Our office responds during working hours (Mon–Sat, 9 AM–4 PM) to arrange your consultation.'],
        ['03', 'In-Person Review', 'Discuss details privately at Office 396 in English, Urdu, or Punjabi. No outcome is guaranteed.'],
      ];

  return `<main>
    <!-- Full-Width Unique WebP Banner: contactCourthouse -->
    <section class="hero-banner hero-banner-wide border-b-dark">
      <div class="hero-bg" data-parallax="hero" aria-hidden="true">
        ${safeImageHtml({ src: ASSETS.contactCourthouse, alt: isUrdu ? 'ڈسٹرکٹ کورٹس منڈی بہاؤالدین عدالت کی عمارت' : 'Courthouse exterior serving District Courts Mandi Bahauddin', ariaHidden: true, priority: true })}
      </div>
      <div class="hero-scrim-side" aria-hidden="true"></div>
      <div class="banner-shell">
        <div class="hero-content hero-enter stack-lg">
          <p class="kicker kicker-mint reveal hero-d1">${isUrdu ? '06 / رابطہ · منڈی بہاؤالدین کی لاء فرم' : '06 / Contact · Law Firm in Mandi Bahauddin'}</p>
          <h1 class="display-xl text-balance reveal hero-d2">
            ${isUrdu ? 'کوئی قانونی معاملہ ہے؟ ہم سے رابطہ کریں۔' : 'Have a legal matter? Let’s get in touch.'}
          </h1>
          <p class="body-lg text-muted-dark reveal hero-d3" style="max-width:640px;">
            ${isUrdu
              ? 'مستحق موکلین کے لیے مفت قانونی مشورہ وکیل کے جائزے کے تحت دستیاب ہو سکتا ہے۔ فون، واٹس ایپ یا آفس 396 ڈسٹرکٹ کورٹس منڈی بہاؤالدین کے ذریعے رابطہ کریں۔'
              : 'Free consultations may be available for deserving clients, subject to the advocate’s assessment. Reach us by phone, WhatsApp, or visit Office 396 at District Courts, Mandi Bahauddin.'}
          </p>
          <div class="btn-row reveal hero-d4">
            <a href="${escapeHtml(FIRM_CONTACT.phoneHref)}" class="btn btn-mint" dir="ltr">
              <span>${isUrdu ? `کال ${escapeHtml(FIRM_CONTACT.phoneSpaced)}` : `Call ${escapeHtml(FIRM_CONTACT.phoneSpaced)}`}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </a>
            <a href="${escapeHtml(FIRM_CONTACT.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">
              <span>${isUrdu ? 'واٹس ایپ چیمبرز' : 'WhatsApp Chambers'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-forest border-b-dark" style="padding-block:40px;">
      <div class="container grid-3">
        ${steps.map(([num, title, desc]) => `
          <div class="card-dark spotlight-card spotlight-dark card-pad reveal" style="flex-direction:row;align-items:flex-start;gap:16px;justify-content:flex-start;">
            <span class="icon-box icon-box-mint font-mono tabular" style="font-weight:700;">${num}</span>
            <div>
              <h2 class="title-md">${escapeHtml(title)}</h2>
              <p class="body-sm text-muted-dark" style="margin-top:4px;">${escapeHtml(desc)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="band bg-offwhite border-b-light">
      <div class="container grid-12" style="align-items:start;">
        <div class="col-span-5 sticky-col stack-lg">
          <div class="stack-sm reveal">
            <p class="kicker kicker-forest">${isUrdu ? '01 / رابطہ فارم' : '01 / Enquiry'}</p>
            <h2 class="display-md">${isUrdu ? 'عمومی پیغام ارسال کریں۔' : 'Send a general enquiry.'}</h2>
            <p class="body-md text-muted-light">
              ${isUrdu
                ? 'مشاورتی رہنمائی کے لیے شعبہ منتخب کریں۔ یہ فارم جمع کروانا وکیل موکل تعلق قائم نہیں کرتا۔'
                : 'Select a legal category for consultation tips. Submitting this form does not establish an advocate-client relationship.'}
            </p>
          </div>
          <div class="card-light card-pad stack-sm reveal" id="matter-prep-card">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid var(--light-outline-variant);">
              <span class="kicker kicker-forest">${isUrdu ? 'مشاورتی رہنمائی' : 'Consultation Guide'}</span>
              <span class="label-sm kicker-forest" id="prep-badge">${escapeHtml(isUrdu ? activePrep.badgeUr : activePrep.badge)}</span>
            </div>
            <p class="body-sm" style="font-weight:600;" id="prep-summary">${escapeHtml(isUrdu ? activePrep.summaryUr : activePrep.summary)}</p>
            <ul class="check-list" id="prep-list">
              ${prepItems.map((it) => `<li>${ICONS.check}<span>${escapeHtml(it)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="stack-sm font-mono reveal" style="font-size:14px;">
            <p class="tabular" dir="ltr"><a href="${escapeHtml(FIRM_CONTACT.phoneHref)}" class="link-draw" style="font-weight:500;">${escapeHtml(FIRM_CONTACT.phoneDisplay)}</a></p>
            <p dir="ltr"><a href="mailto:${escapeHtml(FIRM_CONTACT.email)}" class="link-draw" style="font-weight:500;">${escapeHtml(FIRM_CONTACT.email)}</a></p>
          </div>
        </div>

        <div class="col-span-7 reveal">
          <form id="enquiry-form" class="contact-form" novalidate>
            <div class="privacy-callout">
              <span style="width:20px;height:20px;color:var(--forest-green);flex-shrink:0;margin-top:2px;">${ICONS.shieldCheck}</span>
              <p class="body-sm text-muted-light">
                <strong style="color:var(--charcoal);">${isUrdu ? 'رازداری کا نوٹس:' : 'Privacy Notice:'}</strong>
                ${escapeHtml(isUrdu ? LEGAL_NOTICES.privacy.bodyUr : LEGAL_NOTICES.privacy.bodyEn)}
              </p>
            </div>

            <div class="honeypot-field" aria-hidden="true">
              <label for="website-field">Leave this field empty</label>
              <input id="website-field" name="website" type="text" tabindex="-1" autocomplete="off" />
            </div>

            <div class="field-group">
              <span class="field-label">${isUrdu ? 'عمومی شعبہ منتخب کریں' : 'General enquiry category'}</span>
              <div class="filter-bar" role="group" aria-label="${isUrdu ? 'شعبہ منتخب کریں' : 'Select enquiry category'}">
                ${matterKeys.map((key) => `
                  <button type="button" data-matter-key="${key}" aria-pressed="${selectedMatter === key ? 'true' : 'false'}" class="matter-btn ${selectedMatter === key ? 'is-active' : ''}">${escapeHtml(isUrdu ? MATTER_PREP_DATA[key].buttonLabelUr : MATTER_PREP_DATA[key].buttonLabel)}</button>
                `).join('')}
              </div>
            </div>

            <div class="grid-2">
              <div class="field-group">
                <label for="full-name" class="field-label">${isUrdu ? 'مکمل نام' : 'Full name'} <span style="color:var(--light-error);">*</span></label>
                <input id="full-name" name="name" type="text" required maxlength="100" autocomplete="name" placeholder="${isUrdu ? 'آپ کا مکمل نام' : 'Your full name'}" class="field-input" />
              </div>
              <div class="field-group">
                <label for="phone" class="field-label">${isUrdu ? 'فون نمبر' : 'Phone number'} <span style="color:var(--light-error);">*</span></label>
                <input id="phone" name="phone" type="tel" required maxlength="24" autocomplete="tel" dir="ltr" placeholder="03XX XXXXXXX" class="field-input" />
              </div>
            </div>

            <div class="field-group">
              <label for="email" class="field-label">${isUrdu ? 'ای میل پتہ' : 'Email address'} <span class="label-sm kicker-muted">(${isUrdu ? 'اختیاری' : 'Optional'})</span></label>
              <input id="email" name="email" type="email" maxlength="160" autocomplete="email" dir="ltr" placeholder="you@example.com" class="field-input" />
            </div>

            <div class="field-group">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <label for="enquiry" class="field-label">${isUrdu ? 'مختصر عمومی پیغام' : 'Short general message'} <span style="color:var(--light-error);">*</span></label>
                <span class="label-sm kicker-muted tabular" id="char-count">0/1000</span>
              </div>
              <textarea id="enquiry" name="message" rows="4" required maxlength="1000" placeholder="${isUrdu ? 'مختصراً لکھیں ہم کیا مدد کر سکتے ہیں—شناختی کارڈ نمبر، خفیہ حقائق یا مالی تفصیلات شامل نہ کریں۔' : 'Briefly state how we can help—please do not include CNIC, confidential facts, or financial details.'}" class="field-textarea"></textarea>
            </div>

            <div class="btn-row">
              <button type="submit" id="enquiry-submit-btn" class="btn btn-dark">
                <span id="enquiry-submit-label">${isUrdu ? 'درخواست ارسال کریں' : 'Send enquiry'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
              </button>
              <a id="contact-whatsapp-btn" href="${escapeHtml(FIRM_CONTACT.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-mint btn-mint-alt">
                <span>${isUrdu ? 'واٹس ایپ چیمبرز' : 'WhatsApp Chambers'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
              </a>
            </div>

            <div id="form-feedback" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>

    <section class="band bg-beige">
      <div class="container grid-12" style="align-items:center;">
        <div class="col-span-5 stack-md reveal">
          <p class="kicker kicker-forest">${isUrdu ? '02 / دفتر تشریف لائیں' : '02 / Visit the Office'}</p>
          <h2 class="display-md">${isUrdu ? 'ڈسٹرکٹ کورٹس میں ہمارا پتہ۔' : 'Find us at District Courts.'}</h2>
          <p class="body-md text-muted-light">${escapeHtml(isUrdu ? FIRM_CONTACT.addressUr : FIRM_CONTACT.addressEn)}</p>
          <p class="label-sm">${escapeHtml(isUrdu ? FIRM_CONTACT.hoursUr : FIRM_CONTACT.hoursEn)}</p>
          <div>
            <a href="${escapeHtml(FIRM_CONTACT.mapsHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-mint btn-mint-alt">
              <span>${isUrdu ? 'نقشے پر راستہ دیکھیں' : 'Get directions'}</span><span class="hover-arrow" aria-hidden="true">${arrow}</span>
            </a>
          </div>
        </div>
        <div class="col-span-7 reveal">
          <div class="card-forest spotlight-card spotlight-dark card-pad card-pad-lg stack-lg">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
              <span class="kicker kicker-mint">${isUrdu ? 'ڈسٹرکٹ کورٹس · منڈی بہاؤالدین' : 'District Courts · Mandi Bahauddin'}</span>
              <span class="label-sm tabular text-muted-dark" dir="ltr">${escapeHtml(FIRM_CONTACT.coordinates)}</span>
            </div>
            <div>
              <p class="headline-lg">${isUrdu ? 'آفس 396، لائرز منی کلب کے قریب' : 'Office 396, near Lawyers Mini Club'}</p>
              <p class="body-md text-muted-dark" style="margin-top:8px;">
                ${isUrdu
                  ? `خدمات کے علاقے: ${escapeHtml(FIRM_CONTACT.serviceLocationsUr.join('، '))}۔`
                  : `Serving clients from ${escapeHtml(FIRM_CONTACT.serviceLocations.join(', '))}.`}
              </p>
            </div>
            <div class="grid-3" style="gap:12px;padding-top:16px;border-top:1px solid var(--dark-outline-variant);">
              <div style="background:rgba(5,44,40,0.72);padding:12px;border-radius:var(--radius-sm);">
                <span class="label-sm kicker-mint">${isUrdu ? 'اوقاتِ کار' : 'Office Hours'}</span>
                <p class="body-sm" style="margin-top:4px;">${isUrdu ? 'پیر تا ہفتہ · 9 تا 4' : 'Mon–Sat · 9 AM–4 PM'}</p>
              </div>
              <div style="background:rgba(5,44,40,0.72);padding:12px;border-radius:var(--radius-sm);">
                <span class="label-sm kicker-mint">${isUrdu ? 'زبانیں' : 'Languages'}</span>
                <p class="body-sm" style="margin-top:4px;">${escapeHtml(isUrdu ? FIRM_CONTACT.languagesUr : FIRM_CONTACT.languagesEn)}</p>
              </div>
              <div style="background:rgba(5,44,40,0.72);padding:12px;border-radius:var(--radius-sm);">
                <span class="label-sm kicker-mint">${isUrdu ? 'اتوار' : 'Sunday'}</span>
                <p class="body-sm" style="margin-top:4px;">${isUrdu ? 'بند' : 'Closed'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>`;
}
