import type { BaseTranslation } from '../i18n-types.js'

const en: BaseTranslation = {
  meta: {
    lang: 'en',
    dir: 'ltr',
    title: 'lollipopkit — apps and tools',
    description:
      'Open-source apps, tools and libraries by lollipopkit: ServerBox for managing servers, MMetrics and MFuse for the Mac, and more.',
  },
  nav: {
    apps: 'Apps',
    tools: 'Tools',
    libraries: 'Libraries',
    languageLabel: 'Language',
  },
  hero: {
    title: 'Apps and tools by lollipopkit.',
    subtitle:
      'A server toolbox for every platform, native utilities for the Mac, and the tools and libraries behind them. All open source on GitHub.',
    primaryAction: 'See apps',
  },
  links: {
    website: 'Website',
    source: 'Source',
  },
  filters: {
    label: 'Filter projects',
    language: 'Programming language',
    license: 'License',
    sort: 'Sort',
    all: 'All',
    noLicense: 'No license',
    sortDefault: 'Default',
    sortName: 'Name',
    reset: 'Reset',
    empty: 'No projects match these filters.',
  },
  apps: {
    title: 'Apps',
    serverbox: {
      tagline: 'Server status and toolbox.',
      description:
        'Status charts for CPU, sensors, GPU and more, with an SSH terminal, SFTP, Docker, processes, services and S.M.A.R.T. in one app.',
    },
    mosaicit: {
      tagline: 'On-device privacy redaction for screenshots and photos.',
      description:
        'Detects names, phones, addresses, IDs, QR codes, faces and more without OCR or network access, with five non-reversible redaction styles and a Rust CLI.',
    },
    mmetrics: {
      tagline: 'Apple Silicon system monitor for the menu bar.',
      description:
        'CPU clusters, GPU, power, temperatures, memory, battery, network and disk, read from native macOS interfaces.',
    },
    mfuse: {
      tagline: 'Remote storage in Finder.',
      description:
        'Mounts SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox and OneDrive through File Provider.',
    },
    llmbox: {
      tagline: 'Third-party client for the Anthropic/OpenAI/Gemini API.',
      description:
        'Text, image and audio chat, with sync over WebDAV or iCloud and import from ChatGPT exports. Still in development.',
    },
  },
  tools: {
    title: 'Tools',
    lk: 'A lightweight programming language written in Rust, with a VM and a native compiler backend.',
    liquidGlass: 'Liquid glass and refraction effects for React, Svelte and Vue.',
    exedevCli: 'Unofficial CLI for exe.dev.',
    agentSkills: 'Agent skills for TrailBase, handoffs, linked docs and more.',
    piModelsMetadata: 'Pi extension that lists a provider’s models and adds OpenRouter metadata.',
    utilsFish: 'fish shell utilities for archives and system management.',
  },
  libraries: {
    title: 'Libraries',
    flLib: 'Shared library for the Flutter apps above.',
    redfish: 'Client for the DMTF Redfish API that server BMCs expose.',
    imageHash: 'Image hashes for finding duplicate and similar images.',
    ntexBasicauth: 'Basic authorization middleware for ntex.',
    ntexRatelimiter: 'Rate limiting middleware for ntex.',
    qcl: 'Query Check Language, a small expression language for access control checks.',
    webdavClient: 'WebDAV client, a maintained fork of webdav_client.',
    exaGo: 'SDK for the Exa search API.',
    seaGlass: 'Glass-style design system.',
  },
  footer: {
    blog: 'Blog',
    status: 'Status',
    privacy: 'Privacy',
    terms: 'Terms',
    sponsor: 'Sponsor',
  },
  privacy: {
    title: 'Privacy Policy — lollipopkit',
    description:
      'How lollipopkit.com and lollipopkit\'s apps handle your data, including Google user data.',
  },
  terms: {
    title: 'Terms of Service — lollipopkit',
    description:
      'Terms of service, refund policy, and cancellation policy for lollipopkit.com and LOLLIPOPKIT LLC services.',
  },
  sponsor: {
    title: 'Sponsor — lollipopkit',
    description: 'Sponsor lollipopkit\'s open-source apps and tools.',
    heading: 'Sponsor',
    intro:
      'lollipopkit\'s apps and tools (including ServerBox, MosaicIt, MMetrics, and MFuse) are open source. Voluntary sponsorships help fund ongoing development and maintenance.',
    sponsors: 'Sponsors',
    alipay: 'Alipay',
    verifying: 'Verifying…',
    thanks: 'Thanks for sponsoring lollipopkit.',
    checkoutError: 'Unable to start Stripe checkout. Please try again.',
    rateLimited: 'Too many requests. Please try again in a minute.',
    notePrefix:
      'Voluntary sponsorship — not a tax-deductible charitable donation. For refunds or questions, contact ',
    noteSuffix: '.',
  },
}

export default en
