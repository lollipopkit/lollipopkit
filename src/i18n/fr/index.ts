// TODO: machine translation, not yet reviewed by a native speaker.
import type { Translation } from '../i18n-types.js'

const fr: Translation = {
  meta: {
    lang: 'fr',
    dir: 'ltr',
    title: 'lollipopkit — applications et outils',
    description:
      'Applications, outils et bibliothèques open source par lollipopkit : ServerBox pour gérer vos serveurs, MMetrics et MFuse pour Mac, et plus encore.',
  },
  nav: {
    apps: 'Applications',
    tools: 'Outils',
    libraries: 'Bibliothèques',
    languageLabel: 'Langue',
  },
  hero: {
    title: 'Applications et outils par lollipopkit.',
    subtitle:
      'Une boîte à outils serveur multiplateforme, des utilitaires natifs pour Mac, ainsi que les outils et bibliothèques qui les accompagnent. Le tout open source sur GitHub.',
    primaryAction: 'Voir les applications',
  },
  links: {
    website: 'Site web',
    source: 'Code source',
  },
  filters: {
    label: 'Filtrer les projets',
    language: 'Langage',
    license: 'Licence',
    sort: 'Trier',
    all: 'Tous',
    noLicense: 'Sans licence',
    sortDefault: 'Par défaut',
    sortName: 'Nom',
    reset: 'Réinitialiser',
    empty: 'Aucun projet ne correspond à ces filtres.',
  },
  apps: {
    title: 'Applications',
    serverbox: {
      tagline: 'État des serveurs et boîte à outils.',
      description:
        'Graphiques pour CPU, capteurs, GPU et plus encore, avec terminal SSH, SFTP, Docker, processus, services et S.M.A.R.T. dans une seule application.',
    },
    mosaicit: {
      tagline: 'Masquage local de la vie privée pour captures d’écran et photos.',
      description:
        'Détecte noms, téléphones, adresses, pièces d’identité, codes QR, visages et plus sans OCR ni accès réseau, avec cinq styles irréversibles et une CLI Rust.',
    },
    mmetrics: {
      tagline: 'Moniteur système Apple Silicon pour la barre de menus.',
      description:
        'Clusters CPU, GPU, puissance, températures, mémoire, batterie, réseau et disque lus depuis les interfaces natives macOS.',
    },
    mfuse: {
      tagline: 'Stockage distant dans le Finder.',
      description:
        'Monte SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox et OneDrive via File Provider.',
    },
    llmbox: {
      tagline: 'Client tiers pour les API Anthropic, OpenAI et Gemini.',
      description:
        'Chat texte, image et audio, synchronisation WebDAV ou iCloud et import d’exports ChatGPT. Toujours en développement.',
    },
  },
  tools: {
    title: 'Outils',
    lk: 'Un langage de programmation léger écrit en Rust, avec une VM et un backend compilateur natif.',
    liquidGlass: 'Effets verre liquide et réfraction pour React, Svelte et Vue.',
    exedevCli: 'CLI non officielle pour exe.dev.',
    agentSkills: 'Skills d’agents pour TrailBase, handoffs, documentation liée et plus.',
    piModelsMetadata: 'Extension Pi qui liste les modèles d’un fournisseur et ajoute les métadonnées OpenRouter.',
    utilsFish: 'Utilitaires fish shell pour les archives et la gestion système.',
  },
  libraries: {
    title: 'Bibliothèques',
    flLib: 'Bibliothèque partagée pour les applications Flutter ci-dessus.',
    redfish: 'Client pour l’API DMTF Redfish exposée par les BMC serveur.',
    imageHash: 'Empreintes d’images pour trouver les doublons et images similaires.',
    ntexBasicauth: 'Middleware d’authentification Basic pour ntex.',
    ntexRatelimiter: 'Middleware de limitation de débit pour ntex.',
    qcl: 'Query Check Language, un petit langage d’expressions pour le contrôle d’accès.',
    webdavClient: 'Client WebDAV, fork maintenu de webdav_client.',
    exaGo: 'SDK Go pour l’API de recherche Exa.',
    seaGlass: 'Système de design de style verre.',
  },
  footer: {
    blog: 'Blog',
    status: 'Statut',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    sponsor: 'Sponsoriser',
  },
  privacy: {
    title: 'Politique de confidentialité — lollipopkit',
    description:
      'Comment lollipopkit.com et les applications lollipopkit traitent vos données, y compris les données utilisateur Google.',
  },
  terms: {
    title: 'Conditions d’utilisation — lollipopkit',
    description:
      'Conditions d’utilisation, politique de remboursement et d’annulation pour lollipopkit.com et les services de LOLLIPOPKIT LLC.',
  },
  sponsor: {
    title: 'Sponsoriser — lollipopkit',
    description: 'Soutenez les applications et outils open source de lollipopkit par un parrainage.',
    heading: 'Sponsoriser',
    intro:
      'Les applications et outils de lollipopkit (dont ServerBox, MosaicIt, MMetrics et MFuse) sont open source. Les parrainages volontaires aident à financer leur développement continu.',
    sponsors: 'Sponsors',
    alipay: 'Alipay',
    verifying: 'Vérification…',
    thanks: 'Merci de sponsoriser lollipopkit.',
    checkoutError: 'Impossible de lancer le paiement Stripe. Veuillez réessayer.',
    rateLimited: 'Trop de requêtes. Veuillez réessayer dans une minute.',
    notePrefix:
      'Parrainage volontaire — ce n’est pas un don caritatif déductible d’impôt. Pour tout remboursement ou question, contactez ',
    noteSuffix: '.',
  },
}

export default fr
