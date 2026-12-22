// TODO: machine translation, not yet reviewed by a native speaker.
import type { Translation } from '../i18n-types.js'

const de: Translation = {
  meta: {
    lang: 'de',
    dir: 'ltr',
    title: 'lollipopkit — Apps und Tools',
    description:
      'Open-Source-Apps, Tools und Bibliotheken von lollipopkit: ServerBox für Serververwaltung, MMetrics und MFuse für den Mac und mehr.',
  },
  nav: {
    apps: 'Apps',
    tools: 'Tools',
    libraries: 'Bibliotheken',
    languageLabel: 'Sprache',
  },
  hero: {
    title: 'Apps und Tools von lollipopkit.',
    subtitle:
      'Eine Server-Toolbox für jede Plattform, native Dienstprogramme für den Mac sowie die Tools und Bibliotheken dahinter. Alles Open Source auf GitHub.',
    primaryAction: 'Apps ansehen',
  },
  links: {
    website: 'Website',
    source: 'Quellcode',
  },
  filters: {
    label: 'Projekte filtern',
    language: 'Programmiersprache',
    license: 'Lizenz',
    sort: 'Sortieren',
    all: 'Alle',
    noLicense: 'Keine Lizenz',
    sortDefault: 'Standard',
    sortName: 'Name',
    reset: 'Zurücksetzen',
    empty: 'Keine Projekte entsprechen diesen Filtern.',
  },
  apps: {
    title: 'Apps',
    serverbox: {
      tagline: 'Serverstatus und Toolbox.',
      description:
        'Statusdiagramme für CPU, Sensoren, GPU und mehr – zusammen mit SSH-Terminal, SFTP, Docker, Prozessen, Diensten und S.M.A.R.T. in einer App.',
    },
    mosaicit: {
      tagline: 'Lokale Datenschutz-Schwärzung für Screenshots und Fotos.',
      description:
        'Erkennt Namen, Telefonnummern, Adressen, Ausweise, QR-Codes, Gesichter und mehr ohne OCR oder Netzwerkzugriff – mit fünf unumkehrbaren Stilen und Rust-CLI.',
    },
    mmetrics: {
      tagline: 'Apple-Silicon-Systemmonitor für die Menüleiste.',
      description:
        'CPU-Cluster, GPU, Leistung, Temperaturen, Arbeitsspeicher, Akku, Netzwerk und Datenträger direkt aus nativen macOS-Schnittstellen.',
    },
    mfuse: {
      tagline: 'Entfernter Speicher direkt im Finder.',
      description:
        'Bindet SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox und OneDrive über File Provider ein.',
    },
    llmbox: {
      tagline: 'Drittanbieter-Client für die Anthropic-/OpenAI-/Gemini-API.',
      description:
        'Text-, Bild- und Audio-Chat mit Synchronisierung über WebDAV oder iCloud sowie Import von ChatGPT-Exporten. Noch in Entwicklung.',
    },
  },
  tools: {
    title: 'Tools',
    lk: 'Eine leichtgewichtige Programmiersprache in Rust mit VM und nativem Compiler-Backend.',
    liquidGlass: 'Liquid-Glass- und Brechungseffekte für React, Svelte und Vue.',
    exedevCli: 'Inoffizielle CLI für exe.dev.',
    agentSkills: 'Agent-Skills für TrailBase, Handoffs, verknüpfte Dokumente und mehr.',
    piModelsMetadata: 'Pi-Erweiterung, die Provider-Modelle auflistet und OpenRouter-Metadaten ergänzt.',
    utilsFish: 'fish-Shell-Werkzeuge für Archive und Systemverwaltung.',
  },
  libraries: {
    title: 'Bibliotheken',
    flLib: 'Gemeinsame Bibliothek für die oben genannten Flutter-Apps.',
    redfish: 'Client für die DMTF-Redfish-API von Server-BMCs.',
    imageHash: 'Bild-Hashes zum Finden doppelter und ähnlicher Bilder.',
    ntexBasicauth: 'Basic-Authentifizierungs-Middleware für ntex.',
    ntexRatelimiter: 'Rate-Limiting-Middleware für ntex.',
    qcl: 'Query Check Language, eine kleine Ausdruckssprache für Zugriffsprüfungen.',
    webdavClient: 'WebDAV-Client, ein aktiv gepflegter Fork von webdav_client.',
    exaGo: 'SDK für die Exa-Such-API.',
    seaGlass: 'Designsystem im Glas-Stil.',
  },
  footer: {
    blog: 'Blog',
    status: 'Status',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    sponsor: 'Sponsern',
  },
  privacy: {
    title: 'Datenschutzerklärung — lollipopkit',
    description:
      'Wie lollipopkit.com und die Apps von lollipopkit mit deinen Daten umgehen, einschließlich Google-Nutzerdaten.',
  },
  terms: {
    title: 'Nutzungsbedingungen — lollipopkit',
    description:
      'Nutzungsbedingungen, Rückerstattungs- und Kündigungsrichtlinie für lollipopkit.com und Dienste von LOLLIPOPKIT LLC.',
  },
  sponsor: {
    title: 'Sponsern — lollipopkit',
    description: 'Unterstütze die Open-Source-Apps und Tools von lollipopkit mit einem Sponsoring.',
    heading: 'Sponsern',
    intro:
      'Die Apps und Tools von lollipopkit (darunter ServerBox, MosaicIt, MMetrics und MFuse) sind Open Source. Freiwillige Sponsorings unterstützen die laufende Entwicklung und Wartung.',
    sponsors: 'Sponsoren',
    alipay: 'Alipay',
    verifying: 'Wird überprüft…',
    thanks: 'Vielen Dank für dein Sponsoring von lollipopkit.',
    checkoutError: 'Stripe-Checkout konnte nicht gestartet werden. Bitte versuche es erneut.',
    rateLimited: 'Zu viele Anfragen. Bitte versuche es in einer Minute erneut.',
    notePrefix:
      'Freiwilliges Sponsoring – keine steuerlich absetzbare Spende. Bei Rückerstattungen oder Fragen kontaktiere ',
    noteSuffix: '.',
  },
}

export default de
