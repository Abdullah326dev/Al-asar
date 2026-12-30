import { FIRM_CONTACT, HOME_FAQS } from './data.js';

export const EN_META = {
  home: {
    title: 'Al-Asar Law Firm | Advocate in Mandi Bahauddin & Law Firm in Mandi Bahauddin',
    description:
      'Al-Asar Law Firm is a law firm in Mandi Bahauddin led by Advocate Nawab Hassan Sipra (since 2023) handling civil, criminal, family, and tax/corporate matters across Mandi Bahauddin, Phalia, Kharian & Jhelum.',
  },
  about: {
    title: 'About Our Law Firm in Mandi Bahauddin | Al-Asar Law Firm',
    description:
      'Learn about Al-Asar Law Firm, a law firm in Mandi Bahauddin at Office 396, District Courts, led by Advocate Nawab Hassan Sipra since 2023.',
  },
  expertise: {
    title: 'Legal Services | Advocate in Mandi Bahauddin for Civil, Criminal & Family Law',
    description:
      'Civil litigation, criminal defense, family matters, and tax & corporate legal practice by Al-Asar Law Firm in Mandi Bahauddin, Jhelum, Kharian, and Phalia.',
  },
  team: {
    title: 'Legal Team | Advocates & Barrister at Al-Asar Law Firm Mandi Bahauddin',
    description:
      'Principal Advocate Nawab Hassan Sipra along with Barrister Haris Manzoor Tarar, Tayyab Qadeer Baloch Adv, Kainat Ansar Gondal Adv, and Madiha Zubair Gondal Adv.',
  },
  credentials: {
    title: 'Credentials & Standing | Law Firm in Mandi Bahauddin',
    description:
      'Practice standing and chambers verification notices for Al-Asar Law Firm at Office 396, District Courts, Mandi Bahauddin, Pakistan.',
  },
  contact: {
    title: 'Contact an Advocate in Mandi Bahauddin | Al-Asar Law Firm Office 396',
    description:
      'Call 03187164200, message on WhatsApp, or visit our law firm in Mandi Bahauddin at Office 396, District Courts (Mon–Sat, 9 AM–4 PM).',
  },
};

export const UR_META = {
  home: {
    title: 'العصر لاء فرم | منڈی بہاؤالدین کے وکیل اور لاء فرم',
    description:
      'ایڈووکیٹ نواب حسن سپرا کی قیادت میں منڈی بہاؤالدین میں دیوانی، فوجداری، عائلی اور ٹیکس و کارپوریٹ قانونی خدمات۔ پھالیہ، کھاریاں اور جہلم میں دستیاب۔',
  },
  about: {
    title: 'تعارف | العصر لاء فرم منڈی بہاؤالدین',
    description:
      'آفس 396 ڈسٹرکٹ کورٹس منڈی بہاؤالدین میں قائم العصر لاء فرم اور ہمارے پیشہ ورانہ اصولوں کے بارے میں جانیں۔',
  },
  expertise: {
    title: 'قانونی خدمات | منڈی بہاؤالدین کے وکیل برائے دیوانی، فوجداری و عائلی مقدمات',
    description:
      'دیوانی، فوجداری، عائلی اور ٹیکس و کارپوریٹ قانونی خدمات منڈی بہاؤالدین، پھالیہ، کھاریاں اور جہلم میں۔',
  },
  team: {
    title: 'قانونی ٹیم | العصر لاء فرم منڈی بہاؤالدین',
    description:
      'ایڈووکیٹ نواب حسن سپرا، بیرسٹر حارث منظور تارڑ، طیب قدیر بلوچ ایڈووکیٹ، کائنات انصر گوندل ایڈووکیٹ اور مدیحہ زبیر گوندل ایڈووکیٹ۔',
  },
  credentials: {
    title: 'اسناد اور حیثیت | العصر لاء فرم منڈی بہاؤالدین',
    description: 'العصر لاء فرم آفس 396 ڈسٹرکٹ کورٹس منڈی بہاؤالدین کی پیشہ ورانہ حیثیت اور تصدیقی نوٹس۔',
  },
  contact: {
    title: 'رابطہ | منڈی بہاؤالدین میں وکیل سے مشورہ کریں',
    description:
      'فون 03187164200، واٹس ایپ یا آفس 396 ڈسٹرکٹ کورٹس منڈی بہاؤالدین تشریف لائیں (پیر تا ہفتہ صبح 9 تا شام 4 بجے)۔',
  },
};

export function buildRoutePath(route, lang) {
  if (lang === 'en') {
    return route === 'home' ? '/en' : `/en/${route}`;
  }
  return route === 'home' ? '/ur' : `/ur/${route}`;
}

export function buildPageMeta(route, lang, origin, activeArticle = null) {
  const isUrdu = lang !== 'en';
  const meta = (isUrdu ? UR_META[route] : EN_META[route]) || UR_META.home;
  const canonicalUrl = `${origin}${buildRoutePath(route, isUrdu ? 'ur' : 'en')}`;
  const title = activeArticle
    ? `${isUrdu ? activeArticle.titleUr : activeArticle.title} | ${isUrdu ? 'العصر لاء فرم منڈی بہاؤالدین' : 'Al-Asar Law Firm Mandi Bahauddin'}`
    : meta.title;
  const description = activeArticle ? (isUrdu ? activeArticle.excerptUr : activeArticle.excerpt) : meta.description;

  return {
    isUrdu,
    htmlLang: isUrdu ? 'ur-PK' : 'en-PK',
    dir: isUrdu ? 'rtl' : 'ltr',
    ogLocale: isUrdu ? 'ur_PK' : 'en_PK',
    ogLocaleAlt: isUrdu ? 'en_PK' : 'ur_PK',
    title,
    description,
    canonicalUrl,
    enUrl: `${origin}${buildRoutePath(route, 'en')}`,
    urUrl: `${origin}${buildRoutePath(route, 'ur')}`,
    xDefaultUrl: `${origin}${buildRoutePath(route, 'ur')}`,
    ogImageUrl: `${origin}/images/${
      route === 'about'
        ? 'banner-about.webp'
        : route === 'expertise'
          ? 'banner-expertise.webp'
          : route === 'team'
            ? 'team-library.webp'
            : route === 'credentials'
              ? 'banner-credentials.webp'
              : route === 'contact'
                ? 'contact-courthouse.webp'
                : 'hero-chambers.webp'
    }`,
  };
}

// Reusable in both browser (applySeoHead) and Node.js static prerender script (scripts/prerender.js)
export function buildJsonLd(route, lang, origin, activeArticle = null) {
  const isUrdu = lang !== 'en';
  const canonicalUrl = `${origin}${buildRoutePath(route, isUrdu ? 'ur' : 'en')}`;

  const labelMap = {
    home: { en: 'Home', ur: 'ہوم' },
    about: { en: 'About', ur: 'تعارف' },
    expertise: { en: 'Expertise', ur: 'مہارت' },
    team: { en: 'Team', ur: 'ٹیم' },
    credentials: { en: 'Credentials', ur: 'اسناد' },
    contact: { en: 'Contact', ur: 'رابطہ' },
  };

  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: isUrdu ? 'ہوم' : 'Home',
      item: `${origin}${buildRoutePath('home', isUrdu ? 'ur' : 'en')}`,
    },
  ];
  if (route !== 'home') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: isUrdu ? labelMap[route].ur : labelMap[route].en,
      item: canonicalUrl,
    });
  }

  const payloads = [
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          name: FIRM_CONTACT.firmNameEn,
          alternateName: [FIRM_CONTACT.firmNameUr, 'Al-Asar Law Firm Mandi Bahauddin'],
          url: origin,
          inLanguage: ['ur-PK', 'en-PK'],
        },
        {
          '@type': ['LegalService', 'Attorney'],
          '@id': `${origin}/#legalservice`,
          name: FIRM_CONTACT.firmNameEn,
          alternateName: [FIRM_CONTACT.firmNameUr, 'Advocate in Mandi Bahauddin', 'Law Firm in Mandi Bahauddin'],
          description: isUrdu
            ? 'منڈی بہاؤالدین میں ایڈووکیٹ نواب حسن سپرا کی قیادت میں دیوانی، فوجداری، عائلی اور ٹیکس و کارپوریٹ قانونی خدمات۔'
            : 'Law firm in Mandi Bahauddin led by Advocate Nawab Hassan Sipra providing civil, criminal, family, and tax/corporate legal services.',
          url: origin,
          image: `${origin}/images/hero-chambers.webp`,
          telephone: FIRM_CONTACT.phoneIntl,
          sameAs: [FIRM_CONTACT.linkedinHref, FIRM_CONTACT.facebookHref],
          foundingDate: FIRM_CONTACT.practisingSince,
          knowsLanguage: ['ur-PK', 'en-PK', 'pa'],
          knowsAbout: [
            'Advocate in Mandi Bahauddin',
            'Law Firm in Mandi Bahauddin',
            'Civil Litigation',
            'Criminal Litigation',
            'Family Matters',
            'Tax and Corporate Legal Practice',
          ],
          areaServed: FIRM_CONTACT.serviceLocations.map((city) => ({
            '@type': 'City',
            name: city,
            containedInPlace: { '@type': 'AdministrativeArea', name: 'Punjab, Pakistan' },
          })),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Legal Services in Mandi Bahauddin',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Civil Litigation' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Criminal Litigation' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Family Matters' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tax and Corporate Legal Practice' } },
            ],
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Office 396, District Courts, near Lawyers Mini Club',
            addressLocality: 'Mandi Bahauddin',
            addressRegion: 'Punjab',
            addressCountry: 'PK',
          },
          geo: { '@type': 'GeoCoordinates', latitude: 32.587, longitude: 73.4912 },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '16:00',
            },
          ],
          founder: { '@id': `${origin}/#principal` },
        },
        {
          '@type': 'Person',
          '@id': `${origin}/#principal`,
          name: 'Nawab Hassan Sipra',
          alternateName: 'نواب حسن سپرا',
          jobTitle: 'Principal Advocate',
          worksFor: { '@id': `${origin}/#legalservice` },
          image: `${origin}/images/advocate-nawab-hassan-sipra.webp`,
          telephone: FIRM_CONTACT.phoneIntl,
          sameAs: [FIRM_CONTACT.linkedinHref, FIRM_CONTACT.facebookHref],
          knowsLanguage: ['Urdu', 'English', 'Punjabi'],
          homeLocation: { '@type': 'Place', name: 'Mandi Bahauddin, Punjab, Pakistan' },
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs,
    },
  ];

  if (route === 'home') {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((item) => ({
        '@type': 'Question',
        name: isUrdu ? item.qUr : item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: isUrdu ? item.aUr : item.a,
        },
      })),
    });
  }

  if (activeArticle) {
    payloads.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: isUrdu ? activeArticle.titleUr : activeArticle.title,
      description: isUrdu ? activeArticle.excerptUr : activeArticle.excerpt,
      datePublished: activeArticle.publishedDate,
      author: { '@type': 'Organization', name: isUrdu ? FIRM_CONTACT.firmNameUr : FIRM_CONTACT.firmNameEn },
      publisher: { '@type': 'Organization', name: isUrdu ? FIRM_CONTACT.firmNameUr : FIRM_CONTACT.firmNameEn, url: origin },
      mainEntityOfPage: `${origin}${buildRoutePath('home', isUrdu ? 'ur' : 'en')}`,
      inLanguage: isUrdu ? 'ur-PK' : 'en-PK',
    });
  }

  return payloads;
}

function upsertMeta(selector, attrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

export function applySeoHead(route, lang, activeArticle = null) {
  // Prerendered pages carry the production canonical origin, including on previews.
  const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
  let origin = window.location.origin;
  if (canonical?.startsWith('http://') || canonical?.startsWith('https://')) {
    try {
      origin = new URL(canonical).origin;
    } catch {
      // Fall back to the current origin for an unconfigured development shell.
    }
  }
  const meta = buildPageMeta(route, lang, origin, activeArticle);

  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.dir;
  document.title = meta.title;

  upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, meta.canonicalUrl);
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, meta.ogLocale);
  upsertMeta('meta[property="og:locale:alternate"]', { property: 'og:locale:alternate' }, meta.ogLocaleAlt);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, meta.ogImageUrl);
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, meta.ogImageUrl);

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: meta.canonicalUrl });
  upsertLink('link[rel="alternate"][hreflang="en-PK"]', {
    rel: 'alternate',
    hreflang: 'en-PK',
    href: meta.enUrl,
  });
  upsertLink('link[rel="alternate"][hreflang="ur-PK"]', {
    rel: 'alternate',
    hreflang: 'ur-PK',
    href: meta.urUrl,
  });
  upsertLink('link[rel="alternate"][hreflang="x-default"]', {
    rel: 'alternate',
    hreflang: 'x-default',
    href: meta.xDefaultUrl,
  });

  const payloads = buildJsonLd(route, lang, origin, activeArticle);
  let script = document.getElementById('al-asar-jsonld-dynamic');
  if (!script) {
    script = document.createElement('script');
    script.id = 'al-asar-jsonld-dynamic';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payloads);
}
