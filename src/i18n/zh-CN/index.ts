import type { Translation } from '../i18n-types.js'

const zhCN: Translation = {
  meta: {
    lang: 'zh-CN',
    dir: 'ltr',
    title: 'lollipopkit — 应用与工具',
    description:
      'lollipopkit 的开源应用、工具和库：管理服务器的 ServerBox，Mac 上的 MMetrics 和 MFuse，以及更多。',
  },
  nav: {
    apps: '应用',
    tools: '工具',
    libraries: '库',
    languageLabel: '语言',
  },
  hero: {
    title: 'lollipopkit 的应用与工具。',
    subtitle: '覆盖全平台的服务器工具箱、Mac 原生工具，以及背后的工具和库。全部在 GitHub 开源。',
    primaryAction: '查看应用',
  },
  links: {
    website: '网站',
    source: '源码',
  },
  filters: {
    label: '筛选项目',
    language: '编程语言',
    license: 'License',
    sort: '排序',
    all: '全部',
    noLicense: '无 license',
    sortDefault: '默认',
    sortName: '名称',
    reset: '重置',
    empty: '没有符合筛选条件的项目。',
  },
  apps: {
    title: '应用',
    serverbox: {
      tagline: '服务器状态与工具箱。',
      description:
        'CPU、传感器、GPU 等状态图表，以及 SSH 终端、SFTP、Docker、进程、服务和 S.M.A.R.T.，集中在一个应用里。',
    },
    mosaicit: {
      tagline: '截图与照片的本地离线隐私打码。',
      description:
        '免 OCR、无网络权限，本地识别姓名、手机号、地址、证件号、二维码和人脸等隐私区域，提供五种不可逆打码样式及 Rust CLI。',
    },
    mmetrics: {
      tagline: '菜单栏里的 Apple Silicon 系统监控。',
      description: 'CPU 集群、GPU、功耗、温度、内存、电池、网络和磁盘，数据来自 macOS 原生接口。',
    },
    mfuse: {
      tagline: '在 Finder 中访问远程存储。',
      description:
        '通过 File Provider 挂载 SFTP、S3、WebDAV、SMB、FTP、NFS、Google Drive、Dropbox 和 OneDrive。',
    },
    llmbox: {
      tagline: 'Anthropic/OpenAI/Gemini API 第三方客户端。',
      description: '文本、图片和语音对话，支持 WebDAV / iCloud 同步和导入 ChatGPT 导出文件。仍在开发中。',
    },
  },
  tools: {
    title: '工具',
    lk: '用 Rust 编写的轻量编程语言，包含 VM 和原生编译后端。',
    liquidGlass: '适用于 React、Svelte 和 Vue 的液态玻璃与折射效果。',
    exedevCli: 'exe.dev 的非官方 CLI。',
    agentSkills: '用于 TrailBase、handoff、linked doc 等场景的 agent skills。',
    piModelsMetadata: 'Pi 扩展：列出 provider 的模型并补充 OpenRouter 元数据。',
    utilsFish: 'fish shell 工具集，用于压缩包处理和系统管理。',
  },
  libraries: {
    title: '库',
    flLib: '上面几个 Flutter 应用共用的库。',
    redfish: 'DMTF Redfish API 客户端，用于访问服务器 BMC。',
    imageHash: '计算图片哈希，用于查找重复和相似图片。',
    ntexBasicauth: 'ntex 的 Basic 认证中间件。',
    ntexRatelimiter: 'ntex 的限流中间件。',
    qcl: 'Query Check Language，用于访问控制检查的小型表达式语言。',
    webdavClient: 'WebDAV 客户端，webdav_client 的维护分支。',
    exaGo: 'Exa 搜索 API 的 SDK。',
    seaGlass: '玻璃风格的设计系统。',
  },
  footer: {
    blog: '博客',
    status: '服务状态',
    privacy: '隐私政策',
    terms: '服务条款',
    sponsor: '赞助',
  },
  privacy: {
    title: '隐私政策 — lollipopkit',
    description:
      'lollipopkit.com 及 lollipopkit 的应用如何处理你的数据，包括 Google 用户数据。',
  },
  terms: {
    title: '服务条款 — lollipopkit',
    description: 'lollipopkit.com 及 LOLLIPOPKIT LLC 服务的条款、退款与取消订阅政策。',
  },
  sponsor: {
    title: '赞助 — lollipopkit',
    description: '通过自愿赞助支持 lollipopkit 的开源应用与工具。',
    heading: '赞助',
    intro:
      'lollipopkit 的应用和工具（如 ServerBox、MosaicIt、MMetrics、MFuse）均开源。自愿赞助可用于支持项目的持续开发与维护。',
    sponsors: '赞助者',
    alipay: '支付宝',
    verifying: '正在验证…',
    thanks: '感谢你赞助 lollipopkit。',
    checkoutError: '无法发起 Stripe 结账，请稍后重试。',
    rateLimited: '请求过于频繁，请一分钟后重试。',
    notePrefix: '自愿赞助，非慈善免税捐款。如误付需退款或有疑问，请联系 ',
    noteSuffix: '。',
  },
}

export default zhCN
