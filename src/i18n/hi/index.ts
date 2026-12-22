import type { Translation } from '../i18n-types.js'

// TODO: machine translation, not yet reviewed by a native speaker.
const hi: Translation = {
  meta: {
    lang: 'hi',
    dir: 'ltr',
    title: 'lollipopkit — ऐप्स और टूल्स',
    description:
      'lollipopkit के ओपन-सोर्स ऐप्स, टूल्स और लाइब्रेरी: सर्वर प्रबंधन के लिए ServerBox, Mac के लिए MMetrics व MFuse, और भी बहुत कुछ।',
  },
  nav: {
    apps: 'ऐप्स',
    tools: 'टूल्स',
    libraries: 'लाइब्रेरी',
    languageLabel: 'भाषा',
  },
  hero: {
    title: 'lollipopkit के ऐप्स और टूल्स।',
    subtitle:
      'हर प्लेटफ़ॉर्म के लिए सर्वर टूलबॉक्स, Mac के लिए नेटिव यूटिलिटी, और उनके पीछे के टूल्स व लाइब्रेरी। सब कुछ GitHub पर ओपन सोर्स।',
    primaryAction: 'ऐप्स देखें',
  },
  links: {
    website: 'वेबसाइट',
    source: 'सोर्स',
  },
  filters: {
    label: 'प्रोजेक्ट फ़िल्टर करें',
    language: 'प्रोग्रामिंग भाषा',
    license: 'लाइसेंस',
    sort: 'क्रम',
    all: 'सभी',
    noLicense: 'कोई लाइसेंस नहीं',
    sortDefault: 'डिफ़ॉल्ट',
    sortName: 'नाम',
    reset: 'रीसेट',
    empty: 'इन फ़िल्टर से कोई प्रोजेक्ट मेल नहीं खाता।',
  },
  apps: {
    title: 'ऐप्स',
    serverbox: {
      tagline: 'सर्वर स्थिति और टूलबॉक्स।',
      description:
        'CPU, सेंसर, GPU आदि के स्थिति चार्ट, साथ में SSH टर्मिनल, SFTP, Docker, प्रोसेस, सर्विस और S.M.A.R.T. — एक ही ऐप में।',
    },
    mosaicit: {
      tagline: 'स्क्रीनशॉट और फ़ोटो के लिए ऑन-डिवाइस गोपनीयता मास्किंग।',
      description:
        'बिना OCR या नेटवर्क एक्सेस के नाम, फ़ोन, पते, आईडी, QR कोड, चेहरे और अन्य निजी जानकारी पहचानता है; पाँच अपरिवर्तनीय स्टाइल और एक Rust CLI के साथ।',
    },
    mmetrics: {
      tagline: 'मेन्यू बार के लिए Apple Silicon सिस्टम मॉनिटर।',
      description:
        'CPU क्लस्टर, GPU, पावर, तापमान, मेमोरी, बैटरी, नेटवर्क और डिस्क — macOS के नेटिव इंटरफ़ेस से पढ़े गए।',
    },
    mfuse: {
      tagline: 'Finder में रिमोट स्टोरेज।',
      description:
        'File Provider के ज़रिए SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox और OneDrive माउंट करता है।',
    },
    llmbox: {
      tagline: 'Anthropic/OpenAI/Gemini API के लिए थर्ड-पार्टी क्लाइंट।',
      description:
        'टेक्स्ट, इमेज और ऑडियो चैट, WebDAV या iCloud से सिंक, और ChatGPT एक्सपोर्ट से इम्पोर्ट। अभी विकास में है।',
    },
  },
  tools: {
    title: 'टूल्स',
    lk: 'Rust में लिखी एक हल्की प्रोग्रामिंग भाषा, VM और नेटिव कंपाइलर बैकएंड के साथ।',
    liquidGlass: 'React, Svelte और Vue के लिए लिक्विड ग्लास और रिफ़्रैक्शन इफ़ेक्ट।',
    exedevCli: 'exe.dev के लिए अनौपचारिक CLI।',
    agentSkills: 'TrailBase, हैंडऑफ़, लिंक्ड डॉक्स आदि के लिए एजेंट स्किल्स।',
    piModelsMetadata: 'Pi एक्सटेंशन जो किसी प्रोवाइडर के मॉडल सूचीबद्ध करता है और OpenRouter मेटाडेटा जोड़ता है।',
    utilsFish: 'आर्काइव और सिस्टम प्रबंधन के लिए fish shell यूटिलिटी।',
  },
  libraries: {
    title: 'लाइब्रेरी',
    flLib: 'ऊपर के Flutter ऐप्स की साझा लाइब्रेरी।',
    redfish: 'सर्वर BMC द्वारा दी जाने वाली DMTF Redfish API का क्लाइंट।',
    imageHash: 'डुप्लिकेट और मिलती-जुलती इमेज खोजने के लिए इमेज हैश।',
    ntexBasicauth: 'ntex के लिए Basic ऑथराइज़ेशन मिडलवेयर।',
    ntexRatelimiter: 'ntex के लिए रेट लिमिटिंग मिडलवेयर।',
    qcl: 'Query Check Language, एक्सेस कंट्रोल जाँच के लिए छोटी एक्सप्रेशन भाषा।',
    webdavClient: 'WebDAV क्लाइंट, webdav_client का अनुरक्षित फ़ोर्क।',
    exaGo: 'Exa सर्च API के लिए SDK।',
    seaGlass: 'ग्लास शैली का डिज़ाइन सिस्टम।',
  },
  footer: {
    blog: 'ब्लॉग',
    status: 'स्थिति',
    privacy: 'गोपनीयता',
    terms: 'शर्तें',
    sponsor: 'प्रायोजित करें',
  },
  privacy: {
    title: 'गोपनीयता नीति — lollipopkit',
    description:
      'lollipopkit.com और lollipopkit के ऐप्स आपके डेटा को कैसे संभालते हैं, जिसमें Google उपयोगकर्ता डेटा भी शामिल है।',
  },
  terms: {
    title: 'सेवा की शर्तें — lollipopkit',
    description:
      'lollipopkit.com और LOLLIPOPKIT LLC सेवाओं के लिए सेवा की शर्तें, रिफ़ंड और रद्दीकरण नीति।',
  },
  sponsor: {
    title: 'प्रायोजित करें — lollipopkit',
    description: 'lollipopkit के ओपन-सोर्स ऐप्स और टूल को प्रायोजित करें।',
    heading: 'प्रायोजित करें',
    intro:
      'lollipopkit के ऐप्स और टूल (जैसे ServerBox, MosaicIt, MMetrics और MFuse) ओपन सोर्स हैं। स्वैच्छिक प्रायोजन इनके निरंतर विकास और रखरखाव में मदद करता है।',
    sponsors: 'प्रायोजक',
    alipay: 'Alipay',
    verifying: 'सत्यापन हो रहा है…',
    thanks: 'lollipopkit को प्रायोजित करने के लिए धन्यवाद।',
    checkoutError: 'Stripe चेकआउट शुरू नहीं हो सका। कृपया पुनः प्रयास करें।',
    rateLimited: 'बहुत अधिक अनुरोध। कृपया एक मिनट बाद पुनः प्रयास करें।',
    notePrefix:
      'यह स्वैच्छिक प्रायोजन है — कर-मुक्त धर्मार्थ दान नहीं है। रिफ़ंड या सहायता के लिए संपर्क करें: ',
    noteSuffix: '।',
  },
}

export default hi
