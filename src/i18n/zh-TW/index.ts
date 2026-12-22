import type { Translation } from '../i18n-types.js'

const zhTW: Translation = {
  meta: {
    lang: 'zh-TW',
    dir: 'ltr',
    title: 'lollipopkit — 應用與工具',
    description:
      'lollipopkit 的開源應用、工具與函式庫：跨平台伺服器管理 ServerBox、Mac 系統監控 MMetrics 與遠端掛載工具 MFuse 等。',
  },
  nav: {
    apps: '應用',
    tools: '工具',
    libraries: '函式庫',
    languageLabel: '語言',
  },
  hero: {
    title: 'lollipopkit 的應用與工具。',
    subtitle:
      '跨平台伺服器工具箱、Mac 原生實用工具，以及背後所使用的工具與函式庫。全部在 GitHub 開源。',
    primaryAction: '瀏覽應用',
  },
  links: {
    website: '官網',
    source: '原始碼',
  },
  filters: {
    label: '篩選專案',
    language: '程式語言',
    license: '授權條款',
    sort: '排序',
    all: '全部',
    noLicense: '無授權條款',
    sortDefault: '預設',
    sortName: '名稱',
    reset: '重設',
    empty: '沒有符合目前篩選條件的專案。',
  },
  apps: {
    title: '應用',
    serverbox: {
      tagline: '伺服器狀態與工具箱。',
      description:
        'CPU、感測器、GPU 等狀態圖表，整合 SSH 終端機、SFTP、Docker、程序、服務與 S.M.A.R.T. 於一體。',
    },
    mosaicit: {
      tagline: '截圖與照片的本機隱私打碼工具。',
      description:
        '無需 OCR 或網路即可偵測姓名、電話、地址、證件、QR Code、人臉等資訊，內建五種不可逆遮蔽樣式與 Rust CLI。',
    },
    mmetrics: {
      tagline: '選單列的 Apple Silicon 系統監控。',
      description: '透過 macOS 原生介面讀取 CPU 叢集、GPU、功耗、溫度、記憶體、電池、網路與磁碟資料。',
    },
    mfuse: {
      tagline: '在 Finder 中掛載遠端儲存空間。',
      description:
        '透過 File Provider 掛載 SFTP、S3、WebDAV、SMB、FTP、NFS、Google Drive、Dropbox 與 OneDrive。',
    },
    llmbox: {
      tagline: 'Anthropic / OpenAI / Gemini API 第三方用戶端。',
      description: '支援文字、圖片與音訊對話，透過 WebDAV 或 iCloud 同步，並支援匯入 ChatGPT 紀錄。仍在開發中。',
    },
  },
  tools: {
    title: '工具',
    lk: '使用 Rust 編寫的輕量級程式語言，內建虛擬機與原生編譯後端。',
    liquidGlass: '適用於 React、Svelte 與 Vue 的液態玻璃折射效果。',
    exedevCli: 'exe.dev 的非官方命令列工具。',
    agentSkills: '適用於 TrailBase、handoff、linked docs 等場景的 Agent Skills。',
    piModelsMetadata: '列出供應商模型並補充 OpenRouter 中繼資料的 Pi 擴充套件。',
    utilsFish: '用於壓縮檔與系統管理的 fish shell 工具集。',
  },
  libraries: {
    title: '函式庫',
    flLib: '上述 Flutter 應用共用的基礎函式庫。',
    redfish: '用於伺服器 BMC 的 DMTF Redfish API 用戶端。',
    imageHash: '用於尋找重複與相似圖片的影像雜湊函式庫。',
    ntexBasicauth: 'ntex 的 HTTP Basic 認證中介軟體。',
    ntexRatelimiter: 'ntex 的請求限流中介軟體。',
    qcl: 'Query Check Language，用於存取控制檢查的精簡運算式語言。',
    webdavClient: '持續維護的 webdav_client 分支版本。',
    exaGo: 'Exa 搜尋 API 的 Go SDK。',
    seaGlass: '玻璃風格設計系統。',
  },
  footer: {
    blog: '部落格',
    status: '服務狀態',
    privacy: '隱私政策',
    terms: '服務條款',
    sponsor: '贊助',
  },
  privacy: {
    title: '隱私政策 — lollipopkit',
    description: 'lollipopkit.com 及 lollipopkit 應用如何處理你的資料，包括 Google 使用者資料。',
  },
  terms: {
    title: '服務條款 — lollipopkit',
    description: 'lollipopkit.com 及 LOLLIPOPKIT LLC 服務的條款、退款與取消訂閱政策。',
  },
  sponsor: {
    title: '贊助 — lollipopkit',
    description: '透過自願贊助支持 lollipopkit 的開源應用與工具。',
    heading: '贊助',
    intro:
      'lollipopkit 的應用與工具（如 ServerBox、MosaicIt、MMetrics、MFuse）皆為開源。自願贊助可協助支持專案的持續開發與維護。',
    sponsors: '贊助者',
    alipay: '支付寶',
    verifying: '驗證中…',
    thanks: '感謝你贊助 lollipopkit。',
    checkoutError: '無法啟動 Stripe 結帳，請稍後再試。',
    rateLimited: '請求過於頻繁，請一分鐘後再試。',
    notePrefix: '自願贊助，非慈善免稅捐款。如誤付需退款或有疑問，請聯繫 ',
    noteSuffix: '。',
  },
}

export default zhTW
