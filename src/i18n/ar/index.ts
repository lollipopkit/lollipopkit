import type { Translation } from '../i18n-types.js'

// TODO: machine translation, not yet reviewed by a native speaker.
const ar: Translation = {
  meta: {
    lang: 'ar',
    dir: 'rtl',
    title: 'lollipopkit — تطبيقات وأدوات',
    description:
      'تطبيقات وأدوات ومكتبات مفتوحة المصدر من lollipopkit: ServerBox لإدارة الخوادم، وMMetrics وMFuse لأجهزة Mac، وغيرها.',
  },
  nav: {
    apps: 'التطبيقات',
    tools: 'الأدوات',
    libraries: 'المكتبات',
    languageLabel: 'اللغة',
  },
  hero: {
    title: 'تطبيقات وأدوات من lollipopkit.',
    subtitle:
      'صندوق أدوات للخوادم على كل المنصات، وأدوات أصلية لأجهزة Mac، والأدوات والمكتبات التي تقف خلفها. كلها مفتوحة المصدر على GitHub.',
    primaryAction: 'عرض التطبيقات',
  },
  links: {
    website: 'الموقع',
    source: 'الشيفرة المصدرية',
  },
  filters: {
    label: 'تصفية المشاريع',
    language: 'لغة البرمجة',
    license: 'الترخيص',
    sort: 'الترتيب',
    all: 'الكل',
    noLicense: 'بلا ترخيص',
    sortDefault: 'الافتراضي',
    sortName: 'الاسم',
    reset: 'إعادة الضبط',
    empty: 'لا توجد مشاريع تطابق عوامل التصفية هذه.',
  },
  apps: {
    title: 'التطبيقات',
    serverbox: {
      tagline: 'حالة الخوادم وصندوق أدوات لها.',
      description:
        'رسوم بيانية لحالة المعالج والمستشعرات ومعالج الرسوميات وغيرها، مع طرفية SSH وSFTP وDocker والعمليات والخدمات وS.M.A.R.T. في تطبيق واحد.',
    },
    mosaicit: {
      tagline: 'إخفاء البيانات الخاصة محليًا للقطات الشاشة والصور.',
      description:
        'يكتشف الأسماء وأرقام الهواتف والعناوين والهويات ورموز QR والوجوه وغيرها دون OCR أو اتصال بالشبكة، مع خمسة أنماط غير قابلة للعكس وأداة سطر أوامر بـ Rust.',
    },
    mmetrics: {
      tagline: 'مراقب نظام لـ Apple Silicon في شريط القوائم.',
      description:
        'مجموعات المعالج، ومعالج الرسوميات، والطاقة، ودرجات الحرارة، والذاكرة، والبطارية، والشبكة، والقرص، مقروءة من واجهات macOS الأصلية.',
    },
    mfuse: {
      tagline: 'التخزين البعيد داخل Finder.',
      description:
        'يركّب SFTP وS3 وWebDAV وSMB وFTP وNFS وGoogle Drive وDropbox وOneDrive عبر File Provider.',
    },
    llmbox: {
      tagline: 'عميل غير رسمي لواجهات Anthropic/OpenAI/Gemini البرمجية.',
      description:
        'محادثة نصية وبالصور والصوت، مع المزامنة عبر WebDAV أو iCloud والاستيراد من ملفات تصدير ChatGPT. لا يزال قيد التطوير.',
    },
  },
  tools: {
    title: 'الأدوات',
    lk: 'لغة برمجة خفيفة مكتوبة بـ Rust، مع آلة افتراضية وواجهة خلفية للترجمة الأصلية.',
    liquidGlass: 'تأثيرات الزجاج السائل والانكسار لـ React وSvelte وVue.',
    exedevCli: 'واجهة سطر أوامر غير رسمية لـ exe.dev.',
    agentSkills: 'مهارات للوكلاء لـ TrailBase والتسليم والمستندات المرتبطة وغيرها.',
    piModelsMetadata: 'إضافة لـ Pi تعرض نماذج المزوّد وتضيف إليها بيانات OpenRouter الوصفية.',
    utilsFish: 'أدوات لصدفة fish للتعامل مع الأرشيفات وإدارة النظام.',
  },
  libraries: {
    title: 'المكتبات',
    flLib: 'مكتبة مشتركة بين تطبيقات Flutter أعلاه.',
    redfish: 'عميل لواجهة DMTF Redfish التي توفرها وحدات BMC في الخوادم.',
    imageHash: 'بصمات للصور للعثور على الصور المكررة والمتشابهة.',
    ntexBasicauth: 'وسيط مصادقة Basic لـ ntex.',
    ntexRatelimiter: 'وسيط لتحديد معدل الطلبات لـ ntex.',
    qcl: 'Query Check Language، لغة تعبيرات صغيرة لفحوص التحكم في الوصول.',
    webdavClient: 'عميل WebDAV، نسخة متفرعة مُصانة من webdav_client.',
    exaGo: 'SDK لواجهة بحث Exa.',
    seaGlass: 'نظام تصميم بأسلوب الزجاج.',
  },
  footer: {
    blog: 'المدونة',
    status: 'الحالة',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    sponsor: 'الرعاية',
  },
  privacy: {
    title: 'سياسة الخصوصية — lollipopkit',
    description:
      'كيف يتعامل موقع lollipopkit.com وتطبيقات lollipopkit مع بياناتك، بما في ذلك بيانات مستخدمي Google.',
  },
  terms: {
    title: 'شروط الخدمة — lollipopkit',
    description:
      'شروط الخدمة وسياسة الاسترداد والإلغاء لموقع lollipopkit.com وخدمات LOLLIPOPKIT LLC.',
  },
  sponsor: {
    title: 'الرعاية — lollipopkit',
    description: 'ادعم تطبيقات وأدوات lollipopkit مفتوحة المصدر برعاية طوعية.',
    heading: 'الرعاية',
    intro:
      'تطبيقات وأدوات lollipopkit (مثل ServerBox وMosaicIt وMMetrics وMFuse) مفتوحة المصدر. تساعد الرعاية الطوعية في تمويل تطويرها وصيانتها المستمرة.',
    sponsors: 'الرعاة',
    alipay: 'Alipay',
    verifying: 'جارٍ التحقق…',
    thanks: 'شكراً لرعايتك lollipopkit.',
    checkoutError: 'تعذّر بدء الدفع عبر Stripe. يرجى المحاولة مجدداً.',
    rateLimited: 'طلبات كثيرة جداً. يرجى المحاولة بعد دقيقة.',
    notePrefix: 'رعاية طوعية — ليست تبرعاً خيرياً معفى من الضرائب. للاسترداد أو الاستفسار تواصل عبر ',
    noteSuffix: '.',
  },
}

export default ar
