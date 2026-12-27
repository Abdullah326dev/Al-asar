import { ASSETS } from './assets.js';

export const VALID_ROUTES = ['home', 'about', 'expertise', 'team', 'credentials', 'insights', 'contact'];

export const NAV_ITEMS = [
  { id: 'home', index: '01', label: 'Home', labelUr: 'ہوم' },
  { id: 'about', index: '02', label: 'About', labelUr: 'تعارف' },
  { id: 'expertise', index: '03', label: 'Expertise', labelUr: 'مہارت' },
  { id: 'team', index: '04', label: 'Team', labelUr: 'ٹیم' },
  { id: 'credentials', index: '05', label: 'Credentials', labelUr: 'اسناد' },
  { id: 'insights', index: '06', label: 'Insights', labelUr: 'مضامین' },
  { id: 'contact', index: '07', label: 'Contact', labelUr: 'رابطہ' },
];

export const FIRM_CONTACT = {
  firmNameEn: 'Al-Asar Law Firm',
  firmNameUr: 'الاثر لاء فرم',
  principalAdvocateEn: 'Advocate Nawab Hassan Sipra',
  principalAdvocateUr: 'ایڈووکیٹ نواب حسن سپرا',
  practisingSince: '2023',
  phoneDisplay: '03187164200',
  phoneSpaced: '0318 7164200',
  phoneIntl: '+92-318-7164200',
  phoneHref: 'tel:03187164200',
  whatsappHref: 'https://wa.me/923187164200',
  email: 'Hassaniprince77@gmail.com',
  addressEn: 'Office 396, District Courts, near Lawyers Mini Club, Mandi Bahauddin, Pakistan.',
  addressShortEn: 'Office 396, District Courts, Mandi Bahauddin',
  addressUr: 'آفس 396، ڈسٹرکٹ کورٹس، لائرز منی کلب کے قریب، منڈی بہاؤالدین، پاکستان۔',
  addressShortUr: 'آفس 396، ڈسٹرکٹ کورٹس، منڈی بہاؤالدین',
  hoursEn: 'Monday–Saturday: 9 AM–4 PM · Sunday: Closed',
  hoursUr: 'پیر تا ہفتہ: صبح 9 بجے تا شام 4 بجے · اتوار: بند',
  languagesEn: 'English, Urdu and Punjabi',
  languagesUr: 'انگریزی، اردو اور پنجابی',
  mapsHref: 'https://maps.google.com/?q=District+Courts+Mandi+Bahauddin',
  coordinates: '32.5870° N, 73.4912° E',
  serviceLocations: ['Mandi Bahauddin', 'Jhelum', 'Kharian', 'Phalia'],
  serviceLocationsUr: ['منڈی بہاؤالدین', 'جہلم', 'کھاریاں', 'پھالیہ'],
};

export const FIRM_VALUES = [
  {
    id: 'honesty',
    index: '01',
    icon: 'scale',
    title: 'Honesty',
    titleUr: 'دیانتداری',
    description:
      'Candid assessments of legal facts, realistic timelines, and clear fee discussions before proceedings begin.',
    descriptionUr:
      'کارروائی کے آغاز سے قبل قانونی حقائق کا دیانتدارانہ جائزہ، حقیقت پسندانہ مدت اور فیس سے متعلق واضح گفتگو۔',
  },
  {
    id: 'loyalty',
    index: '02',
    icon: 'shield',
    title: 'Loyalty',
    titleUr: 'وفاداری اور عزم',
    description:
      'Unwavering commitment to protecting client confidentiality and advancing each brief ethically.',
    descriptionUr:
      'موکل کی رازداری کے تحفظ اور ہر مقدمے کو پیشہ ورانہ و اخلاقی اصولوں کے مطابق آگے بڑھانے کا پختہ عزم۔',
  },
  {
    id: 'hard-work',
    index: '03',
    icon: 'scale',
    title: 'Hard Work',
    titleUr: 'محنت اور لگن',
    description:
      'Thorough review of records, statutes, and procedural requirements ahead of every hearing.',
    descriptionUr:
      'ہر سماعت سے قبل ریکارڈ، متعلقہ قوانین اور ضابطے کی تمام ضروریات کی باریک بینی سے جانچ پڑتال۔',
  },
  {
    id: 'attention',
    index: '04',
    icon: 'shield',
    title: 'Dedicated Attention',
    titleUr: 'خصوصی توجہ',
    description:
      'Focused individual attention so clients understand their options clearly in English, Urdu, or Punjabi.',
    descriptionUr:
      'ہر موکل کو انفرادی توجہ تاکہ وہ انگریزی، اردو یا پنجابی میں اپنے قانونی اختیارات واضح طور پر سمجھ سکے۔',
  },
  {
    id: 'communication',
    index: '05',
    icon: 'message',
    title: 'Responsive Communication',
    titleUr: 'بروقت رابطہ',
    description:
      'Timely hearing updates and accessible communication via chambers visits, phone, email, or WhatsApp.',
    descriptionUr:
      'سماعتوں کی بروقت اطلاعات اور چیمبر ملاقات، فون، ای میل یا واٹس ایپ کے ذریعے آسان رابطہ۔',
  },
];

export const PRACTICE_ACCORDION_ITEMS = [
  {
    id: 'civil',
    title: 'Civil Litigation',
    titleUr: 'دیوانی مقدمات',
    description:
      'Property title disputes, specific performance, injunctions, declarations, rent proceedings, and civil appeals before Civil Courts and the High Court.',
    descriptionUr:
      'جائیداد کی ملکیت کے تنازعات، تعمیلِ مختص، حکمِ امتناعی، استقراریہ دعویٰ، کرایہ داری کے مقدمات اور سول کورٹس و ہائی کورٹ میں دیوانی اپیلیں۔',
  },
  {
    id: 'criminal',
    title: 'Criminal Litigation',
    titleUr: 'فوجداری مقدمات',
    description:
      'Pre-arrest and post-arrest bail petitions, trial defense, criminal revisions, quashment petitions, and appellate advocacy.',
    descriptionUr:
      'ضمانت قبل از گرفتاری اور بعد از گرفتاری کی درخواستیں، ٹرائل دفاع، فوجداری نظرثانی، اخراجِ مقدمہ کی درخواستیں اور اپیل کی وکالت۔',
  },
  {
    id: 'family',
    title: 'Family Matters',
    titleUr: 'عائلی معاملات',
    description:
      'Dissolution of marriage, khula, dower recovery, child custody, guardianship, and maintenance proceedings handled with discretion.',
    descriptionUr:
      'تنسیخِ نکاح، خلع، حق مہر کی وصولی، بچوں کی حضانت، سرپرستی اور نان نفقہ کے مقدمات مکمل رازداری اور وقار کے ساتھ۔',
  },
  {
    id: 'corporate',
    title: 'Tax and Corporate Legal Practice',
    titleUr: 'ٹیکس اور کارپوریٹ پریکٹس',
    description:
      'Commercial contracts, partnership deeds, regulatory compliance, and tax filings for local enterprises and individual proprietors.',
    descriptionUr:
      'تجارتی معاہدے، شراکت داری کے دستاویزات، قانونی تعمیل اور مقامی کاروباروں و انفرادی مالکان کے لیے ٹیکس گوشوارے۔',
  },
];

// Principal Advocate — full verified chambers profile & portrait
export const PRINCIPAL_ADVOCATE = {
  id: 'nawab-hassan',
  name: 'Nawab Hassan Sipra',
  nameUr: 'نواب حسن سپرا',
  fullTitle: 'Advocate Nawab Hassan Sipra',
  fullTitleUr: 'ایڈووکیٹ نواب حسن سپرا',
  role: 'Principal Advocate · Al-Asar Law Firm',
  roleUr: 'ایڈووکیٹ · پرنسپل · الاثر لاء فرم',
  locationTag: 'Mandi Bahauddin & Region',
  locationTagUr: 'منڈی بہاؤالدین و گردونواح',
  badgeText: 'Practising Since 2023',
  badgeTextUr: 'پریکٹس 2023 سے',
  bio: 'Leads Al-Asar Law Firm at Office 396, District Courts, Mandi Bahauddin. Serving clients across Mandi Bahauddin, Jhelum, Kharian, and Phalia with a disciplined focus on civil litigation, criminal defense, family matters, and tax and corporate advisory.',
  bioUr: 'آفس 396، ڈسٹرکٹ کورٹس منڈی بہاؤالدین میں الاثر لاء فرم کی قیادت کر رہے ہیں۔ منڈی بہاؤالدین، جہلم، کھاریاں اور پھالیہ کے موکلین کو دیوانی، فوجداری، عائلی اور ٹیکس و کارپوریٹ معاملات میں منظم قانونی نمائندگی فراہم کرتے ہیں۔',
  education: 'Details subject to advocate approval before publication',
  educationUr: 'تفصیلات اشاعت سے قبل وکیل کی منظوری سے مشروط ہیں',
  admissions: 'Enrolled Advocate · Details subject to verification',
  admissionsUr: 'مندرج ایڈووکیٹ · تفصیلات تصدیق کے تحت ہیں',
  areas: ['Civil Litigation', 'Criminal Litigation', 'Family Matters', 'Tax & Corporate Practice'],
  areasUr: ['دیوانی مقدمات', 'فوجداری مقدمات', 'عائلی معاملات', 'ٹیکس اور کارپوریٹ پریکٹس'],
  callLabel: 'Call 0318 7164200 ↗',
  callLabelUr: 'کال 0318 7164200 ↙',
  image: ASSETS.advocateNawabHassanPortrait,
};

// Other Team Members — intentionally ONLY names and titles (no photos or extra info)
export const TEAM_ROSTER = [
  {
    id: 'haris-tarar',
    index: '01',
    displayName: 'Barrister Haris Manzoor Tarar',
    displayNameUr: 'بیرسٹر حارث منظور تارڑ',
  },
  {
    id: 'tayyab-baloch',
    index: '02',
    displayName: 'Tayyab Qadeer Baloch Adv',
    displayNameUr: 'طیب قدیر بلوچ ایڈووکیٹ',
  },
  {
    id: 'kainat-gondal',
    index: '03',
    displayName: 'Kainat Ansar Gondal Adv',
    displayNameUr: 'کائنات انصر گوندل ایڈووکیٹ',
  },
  {
    id: 'madiha-gondal',
    index: '04',
    displayName: 'Madiha Zubair Gondal Adv',
    displayNameUr: 'مدیحہ زبیر گوندل ایڈووکیٹ',
  },
];

export const HOME_FAQS = [
  {
    q: 'How can I contact an advocate at Al-Asar Law Firm in Mandi Bahauddin?',
    qUr: 'منڈی بہاؤالدین میں الاثر لاء فرم کے وکیل سے کیسے رابطہ کیا جا سکتا ہے؟',
    a: 'You can call or message 03187164200 on WhatsApp, email Hassaniprince77@gmail.com, or visit Office 396, District Courts, near Lawyers Mini Club, Mandi Bahauddin (Monday–Saturday, 9 AM–4 PM).',
    aUr: 'آپ 03187164200 پر کال یا واٹس ایپ، Hassaniprince77@gmail.com پر ای میل، یا پیر تا ہفتہ صبح 9 تا شام 4 بجے آفس 396، ڈسٹرکٹ کورٹس منڈی بہاؤالدین تشریف لا سکتے ہیں۔',
  },
  {
    q: 'Which legal services does this law firm in Mandi Bahauddin provide?',
    qUr: 'الاثر لاء فرم منڈی بہاؤالدین میں کون سی قانونی خدمات فراہم کرتی ہے؟',
    a: 'Al-Asar Law Firm handles civil litigation, criminal litigation (including bail petitions and trial defense), family matters (khula, custody, maintenance, dower), and tax and corporate legal practice.',
    aUr: 'الاثر لاء فرم دیوانی مقدمات، فوجداری مقدمات (بشمول ضمانت اور ٹرائل دفاع)، عائلی معاملات (خلع، حضانت، نان نفقہ، حق مہر) اور ٹیکس و کارپوریٹ قانونی خدمات فراہم کرتی ہے۔',
  },
  {
    q: 'Which cities and tehsils are served besides Mandi Bahauddin?',
    qUr: 'منڈی بہاؤالدین کے علاوہ کن علاقوں میں خدمات دستیاب ہیں؟',
    a: 'Led by Advocate Nawab Hassan Sipra (practising since 2023), the firm serves clients across Mandi Bahauddin, Phalia, Kharian, and Jhelum in English, Urdu, and Punjabi.',
    aUr: 'ایڈووکیٹ نواب حسن سپرا (پریکٹس 2023 سے) کی قیادت میں فرم منڈی بہاؤالدین، پھالیہ، کھاریاں اور جہلم کے موکلین کو انگریزی، اردو اور پنجابی میں خدمات فراہم کرتی ہے۔',
  },
  {
    q: 'Are consultations available in Urdu and Punjabi?',
    qUr: 'کیا اردو اور پنجابی میں قانونی مشاورت دستیاب ہے؟',
    a: 'Yes. Consultations are offered in English, Urdu, and Punjabi. Free consultations may be available for deserving clients, subject to the advocate’s assessment.',
    aUr: 'جی ہاں۔ قانونی مشاورت انگریزی، اردو اور پنجابی میں دستیاب ہے۔ مستحق موکلین کے لیے مفت مشورہ وکیل کے جائزے سے مشروط ہو سکتا ہے۔',
  },
];

export const HOME_CREDENTIALS = [
  {
    id: 'bar-standing',
    kicker: 'Practice Record',
    kickerUr: 'پریکٹس ریکارڈ',
    title: 'Bar Council Enrollment & Standing',
    titleUr: 'بار کونسل اندراج اور پیشہ ورانہ حیثیت',
    summary:
      'Active legal practice led by Advocate Nawab Hassan Sipra (practising since 2023) at District Courts, Mandi Bahauddin. Official certificate scans are displayed only with advocate approval and with private ID details redacted.',
    summaryUr:
      'ڈسٹرکٹ کورٹس منڈی بہاؤالدین میں ایڈووکیٹ نواب حسن سپرا (پریکٹس 2023 سے) کی قیادت میں فعال قانونی خدمات۔ سرکاری اسناد صرف منظوری کے بعد اور ذاتی شناختی تفصیلات کے تحفظ کے ساتھ دکھائی جاتی ہیں۔',
    footerLabel: 'Approval Required',
    footerLabelUr: 'تصدیق کے تحت',
    buttonLabel: 'View notice',
    buttonLabelUr: 'تفصیل دیکھیں',
    modalTitle: 'Bar Council Enrollment & Standing',
    modalTitleUr: 'بار کونسل اندراج اور پیشہ ورانہ حیثیت',
    modalBody:
      'Verified enrolment certificates supplied by the advocate will be published here with private identification details removed. Contact Office 396 during court hours for official verification requests.',
    modalBodyUr:
      'وکیل صاحب کی جانب سے فراہم کردہ تصدیق شدہ اسناد ذاتی شناختی تفصیلات کے بغیر یہاں شائع کی جائیں گی۔ تصدیق کے لیے آفس 396 سے رابطہ کریں۔',
  },
  {
    id: 'district-bar',
    kicker: 'Chambers',
    kickerUr: 'چیمبرز',
    title: 'Office 396 · District Courts Mandi Bahauddin',
    titleUr: 'آفس 396 · ڈسٹرکٹ کورٹس منڈی بہاؤالدین',
    summary: 'Located near Lawyers Mini Club serving Mandi Bahauddin, Jhelum, Kharian, and Phalia.',
    summaryUr: 'لائرز منی کلب کے قریب منڈی بہاؤالدین، جہلم، کھاریاں اور پھالیہ کے موکلین کے لیے خدمات۔',
    footerLabel: 'Location',
    footerLabelUr: 'مقام',
    buttonLabel: 'View',
    buttonLabelUr: 'دیکھیں',
    modalTitle: 'Office 396 · District Courts Mandi Bahauddin',
    modalTitleUr: 'آفس 396 · ڈسٹرکٹ کورٹس منڈی بہاؤالدین',
    modalBody:
      'Office 396, District Courts, near Lawyers Mini Club, Mandi Bahauddin, Pakistan. Open Monday–Saturday, 9 AM–4 PM (Sunday closed).',
    modalBodyUr:
      'آفس 396، ڈسٹرکٹ کورٹس، لائرز منی کلب کے قریب، منڈی بہاؤالدین، پاکستان۔ پیر تا ہفتہ صبح 9 تا شام 4 بجے (اتوار بند)۔',
  },
  {
    id: 'tax-corporate',
    kicker: 'Tax & Corporate',
    kickerUr: 'ٹیکس اور کارپوریٹ',
    title: 'Tax & Corporate Legal Practice',
    titleUr: 'ٹیکس اور کارپوریٹ قانونی خدمات',
    summary: 'Commercial documentation, compliance guidance, and statutory filings.',
    summaryUr: 'تجارتی دستاویزات، قانونی تعمیل اور گوشواروں سے متعلق رہنمائی۔',
    footerLabel: 'Advisory',
    footerLabelUr: 'مشاورت',
    buttonLabel: 'View',
    buttonLabelUr: 'دیکھیں',
    modalTitle: 'Tax & Corporate Legal Practice',
    modalTitleUr: 'ٹیکس اور کارپوریٹ قانونی خدمات',
    modalBody:
      'Practical advisory covering commercial agreements, partnership documentation, and general tax compliance matters. Scope is confirmed upon initial chambers assessment.',
    modalBodyUr:
      'تجارتی معاہدوں، شراکت داری کے دستاویزات اور عمومی ٹیکس تعمیل کے لیے عملی رہنمائی۔ دائرہ کار کا تعین ابتدائی مشاورت پر کیا جاتا ہے۔',
  },
];

// Featured article uses unique photography; secondary briefings use clean typographic cards (zero repeated images)
export const INSIGHT_ARTICLES = [
  {
    id: 'land-title-verification',
    slug: 'verifying-land-title-mutation-records',
    index: '01',
    category: 'property',
    featured: true,
    kicker: 'Property Law',
    kickerUr: 'قانونِ جائیداد',
    readTime: '5 min read',
    readTimeUr: '5 منٹ مطالعہ',
    publishedDate: '2026-01-15',
    reviewStatus: 'Pending advocate review',
    reviewStatusUr: 'وکیل کے جائزے کے تحت',
    title: 'Verifying Land Title & Mutation Records Before Purchase',
    titleUr: 'خریداری سے قبل اراضی کے انتقال اور ملکیت کی تصدیق',
    excerpt:
      'Before signing an agreement to sell or paying earnest money, buyers in Mandi Bahauddin, Phalia, Kharian, and Jhelum should review Fard Malkiyat, Jamabandi entries, and any pending stay orders.',
    excerptUr:
      'معاہدہ بیع پر دستخط یا بیعانہ ادا کرنے سے قبل منڈی بہاؤالدین، پھالیہ، کھاریاں اور جہلم میں فردِ ملکیت، جمع بندی اور حکمِ امتناعی کا جائزہ ضرور لیں۔',
    takeaway:
      'General guidance only: always verify original revenue records and seek formal legal advice before signing property agreements.',
    takeawayUr:
      'صرف عمومی رہنمائی: جائیداد کے معاہدوں پر دستخط سے قبل اصل ریونیو ریکارڈ کی تصدیق اور باقاعدہ قانونی مشورہ حاصل کریں۔',
    author: 'Adv. Nawab Hassan Sipra',
    authorUr: 'ایڈووکیٹ نواب حسن سپرا',
    modalCategory: 'Property Law · Pending advocate review',
    modalCategoryUr: 'قانونِ جائیداد · وکیل کے جائزے کے تحت',
    body: 'Property disputes frequently stem from unverified revenue records or unrecorded prior agreements. Before executing a sale deed, buyers are generally advised to inspect certified Fard copies, verify mutation (Intiqal) chains in the Jamabandi, confirm physical possession boundaries, and check for pending civil injunctions. This note is for general awareness only and must be reviewed with an advocate regarding your specific facts.',
    bodyUr: 'جائیداد کے زیادہ تر تنازعات غیر تصدیق شدہ ریونیو ریکارڈ یا سابقہ غیر درج معاہدوں کی وجہ سے پیدا ہوتے ہیں۔ بیع نامہ کی تکمیل سے پہلے خریداروں کو عموماً مشورہ دیا جاتا ہے کہ وہ تصدیق شدہ فرد کا معائنہ کریں، جمع بندی میں انتقالات کا سلسلہ دیکھیں، موقع پر قبضے اور حدود کی تصدیق کریں اور کسی زیرِ التوا حکمِ امتناعی کو چیک کریں۔ یہ مضمون صرف عمومی آگاہی کے لیے ہے اور آپ کے مخصوص حقائق پر وکیل سے مشورہ ضروری ہے۔',
    image: ASSETS.insightsPropertyRecords,
  },
  {
    id: 'pre-arrest-bail',
    slug: 'pre-arrest-bail-overview',
    index: '02',
    category: 'criminal',
    kicker: 'Criminal Procedure',
    kickerUr: 'ضابطہ فوجداری',
    readTime: '4 min read',
    readTimeUr: '4 منٹ مطالعہ',
    publishedDate: '2026-01-22',
    reviewStatus: 'Pending advocate review',
    reviewStatusUr: 'وکیل کے جائزے کے تحت',
    title: 'Pre-Arrest Bail: General Overview & First Hearing Prep',
    titleUr: 'ضمانت قبل از گرفتاری: عمومی جائزہ اور پہلی سماعت کی تیاری',
    excerpt:
      'How prompt legal consultation and organized background context help prepare protective bail applications before Sessions Courts.',
    excerptUr: 'بروقت مشاورت اور منظم حقائق سیشن کورٹس میں حفاظتی ضمانت کی درخواست کی تیاری میں کس طرح مددگار ہوتے ہیں۔',
    author: 'Al-Asar Law Firm Chambers',
    authorUr: 'الاثر لاء فرم چیمبرز',
    modalCategory: 'Criminal Procedure · Pending advocate review',
    modalCategoryUr: 'ضابطہ فوجداری · وکیل کے جائزے کے تحت',
    body: 'Pre-arrest bail is a protective legal remedy requiring prompt attention and accurate procedural preparation. Speaking directly with counsel early helps determine applicable statutory grounds and hearing timelines. This summary is informational only and does not constitute legal advice.',
    bodyUr: 'ضمانت قبل از گرفتاری ایک حفاظتی قانونی چارہ جوئی ہے جس کے لیے فوری توجہ اور درست قانونی تیاری ضروری ہوتی ہے۔ ابتدا ہی میں وکیل سے براہ راست مشورہ کرنے سے متعلقہ قانونی نکات اور سماعت کی مدت کا تعین آسان ہو جاتا ہے۔ یہ خلاصہ صرف معلومات کے لیے ہے اور رسمی قانونی مشورہ نہیں ہے۔',
    image: null,
  },
  {
    id: 'family-maintenance-custody',
    slug: 'family-court-maintenance-custody-guide',
    index: '03',
    category: 'family',
    kicker: 'Family Law',
    kickerUr: 'عائلی قانون',
    readTime: '4 min read',
    readTimeUr: '4 منٹ مطالعہ',
    publishedDate: '2026-02-04',
    reviewStatus: 'Pending advocate review',
    reviewStatusUr: 'وکیل کے جائزے کے تحت',
    title: 'Maintenance & Custody Proceedings in Family Courts',
    titleUr: 'فیملی کورٹس میں نان نفقہ اور حضانت کے مراحل',
    excerpt:
      'A plain-spoken overview of pre-trial reconciliation, interim maintenance considerations, and child welfare petitions.',
    excerptUr: 'مصالحت کی ابتدائی کارروائی، عبوری نان نفقہ اور بچوں کی فلاح و حضانت کی درخواستوں کا سادہ جائزہ۔',
    author: 'Al-Asar Law Firm Chambers',
    authorUr: 'الاثر لاء فرم چیمبرز',
    modalCategory: 'Family Law · Pending advocate review',
    modalCategoryUr: 'عائلی قانون · وکیل کے جائزے کے تحت',
    body: 'Family court procedures generally include pre-trial reconciliation efforts followed by interim orders and evidentiary hearings where needed. Every family matter is unique and handled confidentially. This note provides general information only and does not establish an advocate-client relationship.',
    bodyUr: 'فیملی کورٹ کی کارروائی میں عموماً ٹرائل سے پہلے مصالحتی کوششیں، عبوری احکامات اور ضرورت پڑنے پر شہادت کی سماعتیں شامل ہوتی ہیں۔ ہر عائلی معاملہ منفرد اور رازداری کا متقاضی ہوتا ہے۔ یہ تحریر صرف عمومی معلومات فراہم کرتی ہے اور وکیل موکل تعلق قائم نہیں کرتی۔',
    image: null,
  },
  {
    id: 'partnership-deeds-tax-notices',
    slug: 'partnership-deeds-tax-notice-response',
    index: '04',
    category: 'corporate',
    kicker: 'Corporate & Tax',
    kickerUr: 'کارپوریٹ اور ٹیکس',
    readTime: '5 min read',
    readTimeUr: '5 منٹ مطالعہ',
    publishedDate: '2026-02-12',
    reviewStatus: 'Pending advocate review',
    reviewStatusUr: 'وکیل کے جائزے کے تحت',
    title: 'Drafting Partnership Deeds & Responding to Tax Notices',
    titleUr: 'شراکت داری کے معاہدے اور ٹیکس نوٹسز کا جواب',
    excerpt:
      'Key considerations for local business agreements and general statutory timelines when reviewing tax correspondence.',
    excerptUr: 'مقامی کاروباری شراکت داری کی ضروری شقیں اور ٹیکس نوٹسز کے قانونی جواب سے متعلق بنیادی نکات۔',
    author: 'Al-Asar Law Firm Chambers',
    authorUr: 'الاثر لاء فرم چیمبرز',
    modalCategory: 'Corporate & Tax · Pending advocate review',
    modalCategoryUr: 'کارپوریٹ اور ٹیکس · وکیل کے جائزے کے تحت',
    body: 'Well-drafted partnership deeds reduce commercial friction by setting out capital contributions, profit sharing, and exit terms clearly. When receiving a tax notice, prompt review of deadlines with qualified counsel is essential. Content pending final review by the advocate.',
    bodyUr: 'واضح اور جامع شراکت داری کے معاہدے سرمایہ کاری، منافع کی تقسیم اور علیحدگی کی شرائط طے کر کے کاروباری تنازعات کم کرتے ہیں۔ کسی بھی ٹیکس نوٹس کی صورت میں مقررہ تاریخوں کا فوری جائزہ ضروری ہے۔ یہ مواد وکیل کی حتمی نظرثانی سے مشروط ہے۔',
    image: null,
  },
];

export const MATTER_PREP_DATA = {
  civil: {
    buttonLabel: 'Civil Litigation',
    buttonLabelUr: 'دیوانی مقدمات',
    badge: 'Civil',
    badgeUr: 'دیوانی',
    summary: 'Before your in-person consultation (do not upload or send sensitive documents online):',
    summaryUr: 'بالشافہ مشاورت سے پہلے (آن لائن حساس دستاویزات نہ بھیجیں):',
    items: [
      'Prepare a brief verbal timeline of the dispute',
      'Note the tehsil/district where the property or contract is located',
      'Bring relevant records directly to Office 396 for private review',
    ],
    itemsUr: [
      'تنازعہ کے واقعات کی مختصر ترتیب ذہن میں رکھیں',
      'متعلقہ جائیداد یا معاہدے کی تحصیل/ضلع نوٹ کریں',
      'متعلقہ ریکارڈ ذاتی جائزے کے لیے براہ راست آفس 396 لائیں',
    ],
  },
  criminal: {
    buttonLabel: 'Criminal Litigation',
    buttonLabelUr: 'فوجداری مقدمات',
    badge: 'Criminal',
    badgeUr: 'فوجداری',
    summary: 'Before your in-person consultation (keep confidential details offline):',
    summaryUr: 'بالشافہ مشاورت سے پہلے (خفیہ تفصیلات آن لائن شیئر نہ کریں):',
    items: [
      'Note any upcoming court or hearing date',
      'Mention only the general category (e.g., bail or defense) online',
      'Discuss facts strictly in person or via scheduled call with counsel',
    ],
    itemsUr: [
      'آنے والی عدالت یا سماعت کی تاریخ نوٹ کر لیں',
      'آن لائن صرف عمومی نوعیت (مثلاً ضمانت یا دفاع) لکھیں',
      'مکمل حقائق صرف ملاقات یا طے شدہ کال پر وکیل سے بیان کریں',
    ],
  },
  family: {
    buttonLabel: 'Family Matters',
    buttonLabelUr: 'عائلی معاملات',
    badge: 'Family',
    badgeUr: 'عائلی',
    summary: 'Before your confidential chambers meeting:',
    summaryUr: 'چیمبرز میں رازدارانہ ملاقات سے قبل:',
    items: [
      'List your main questions regarding custody, maintenance, or dissolution',
      'Choose your preferred language: English, Urdu, or Punjabi',
      'Avoid sharing private personal records through website forms',
    ],
    itemsUr: [
      'حضانت، نان نفقہ یا تنسیخِ نکاح سے متعلق بنیادی سوالات نوٹ کریں',
      'اپنی پسندیدہ زبان منتخب کریں: انگریزی، اردو یا پنجابی',
      'ویب سائٹ فارم میں ذاتی ریکارڈ شیئر کرنے سے گریز کریں',
    ],
  },
  corporate: {
    buttonLabel: 'Tax & Corporate',
    buttonLabelUr: 'ٹیکس اور کارپوریٹ',
    badge: 'Corporate',
    badgeUr: 'کارپوریٹ',
    summary: 'Before your initial advisory discussion:',
    summaryUr: 'ابتدائی مشاورتی گفتگو سے قبل:',
    items: [
      'Note the nature of your business enquiry or general compliance topic',
      'Mention whether there is an upcoming filing or response deadline',
      'Do not include financial statements or private tax IDs in this form',
    ],
    itemsUr: [
      'کاروباری معاملے یا قانونی تعمیل کی عمومی نوعیت نوٹ کریں',
      'اگر کسی فائلنگ یا جواب کی آخری تاریخ قریب ہو تو ذکر کریں',
      'اس فارم میں مالی بیانات یا ٹیکس شناختی نمبر شامل نہ کریں',
    ],
  },
};

export const LEGAL_NOTICES = {
  privacy: {
    titleEn: 'Privacy Notice',
    bodyEn:
      'Enquiries submitted through this website are used solely to respond to your initial request for a consultation with Al-Asar Law Firm. Please do not submit CNIC numbers, confidential case details, financial records, or sensitive legal documents through the website form. Information submitted online does not itself establish an advocate-client relationship.',
    titleUr: 'رازداری کا نوٹس',
    bodyUr:
      'اس ویب سائٹ کے ذریعے جمع کروائی گئی معلومات صرف ابتدائی رابطے اور مشاورت کے جواب کے لیے استعمال ہوتی ہیں۔ براہ کرم فارم میں شناختی کارڈ نمبر، خفیہ مقدمے کی تفصیلات، مالی ریکارڈ یا حساس قانونی دستاویزات شامل نہ کریں۔',
  },
  disclaimer: {
    titleEn: 'Legal Disclaimer',
    bodyEn:
      'Information on this website is provided for general informational purposes only and does not constitute formal legal advice, guarantee any legal outcome, or establish an advocate-client relationship. Free consultations may be available for deserving clients, subject to the advocate’s assessment. Legal insights and unverified profile details are subject to advocate review and approval.',
    titleUr: 'قانونی دستبرداری',
    bodyUr:
      'اس ویب سائٹ پر موجود معلومات صرف عمومی آگاہی کے لیے ہیں اور رسمی قانونی مشورہ، کسی قانونی نتیجے کی ضمانت، یا وکیل موکل تعلق قائم نہیں کرتیں۔ مستحق موکلین کے لیے مفت قانونی مشورہ وکیل کے جائزے سے مشروط ہے۔',
  },
};
