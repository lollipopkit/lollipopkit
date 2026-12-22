// TODO: machine translation, not yet reviewed by a native speaker.
import type { Translation } from '../i18n-types.js'

const pt: Translation = {
  meta: {
    lang: 'pt',
    dir: 'ltr',
    title: 'lollipopkit — apps e ferramentas',
    description:
      'Apps, ferramentas e bibliotecas de código aberto por lollipopkit: ServerBox para gerenciar servidores, MMetrics e MFuse para Mac e muito mais.',
  },
  nav: {
    apps: 'Apps',
    tools: 'Ferramentas',
    libraries: 'Bibliotecas',
    languageLabel: 'Idioma',
  },
  hero: {
    title: 'Apps e ferramentas por lollipopkit.',
    subtitle:
      'Uma caixa de ferramentas para servidores em qualquer plataforma, utilitários nativos para Mac e as ferramentas e bibliotecas por trás deles. Tudo open source no GitHub.',
    primaryAction: 'Ver apps',
  },
  links: {
    website: 'Site',
    source: 'Código',
  },
  filters: {
    label: 'Filtrar projetos',
    language: 'Linguagem',
    license: 'Licença',
    sort: 'Ordenar',
    all: 'Todos',
    noLicense: 'Sem licença',
    sortDefault: 'Padrão',
    sortName: 'Nome',
    reset: 'Redefinir',
    empty: 'Nenhum projeto corresponde a esses filtros.',
  },
  apps: {
    title: 'Apps',
    serverbox: {
      tagline: 'Status de servidores e caixa de ferramentas.',
      description:
        'Gráficos de CPU, sensores, GPU e mais, com terminal SSH, SFTP, Docker, processos, serviços e S.M.A.R.T. em um só app.',
    },
    mosaicit: {
      tagline: 'Ocultação local de privacidade para capturas de tela e fotos.',
      description:
        'Detecta nomes, telefones, endereços, documentos, QR codes, rostos e mais sem OCR ou acesso à rede, com cinco estilos irreversíveis e CLI em Rust.',
    },
    mmetrics: {
      tagline: 'Monitor de sistema Apple Silicon na barra de menus.',
      description:
        'Clusters de CPU, GPU, energia, temperaturas, memória, bateria, rede e disco lidos pelas interfaces nativas do macOS.',
    },
    mfuse: {
      tagline: 'Armazenamento remoto no Finder.',
      description:
        'Monta SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox e OneDrive via File Provider.',
    },
    llmbox: {
      tagline: 'Cliente de terceiros para as APIs Anthropic, OpenAI e Gemini.',
      description:
        'Chat de texto, imagem e áudio, sincronização por WebDAV ou iCloud e importação de exportações do ChatGPT. Ainda em desenvolvimento.',
    },
  },
  tools: {
    title: 'Ferramentas',
    lk: 'Uma linguagem de programação leve escrita em Rust, com VM e backend de compilador nativo.',
    liquidGlass: 'Efeitos de vidro líquido e refração para React, Svelte e Vue.',
    exedevCli: 'CLI não oficial para exe.dev.',
    agentSkills: 'Skills de agentes para TrailBase, handoffs, documentação conectada e mais.',
    piModelsMetadata: 'Extensão Pi que lista modelos de um provedor e adiciona metadados do OpenRouter.',
    utilsFish: 'Utilitários fish shell para arquivos compactados e gerenciamento de sistema.',
  },
  libraries: {
    title: 'Bibliotecas',
    flLib: 'Biblioteca compartilhada para os apps Flutter acima.',
    redfish: 'Cliente para a API DMTF Redfish exposta por BMCs de servidor.',
    imageHash: 'Hashes de imagem para encontrar imagens duplicadas e semelhantes.',
    ntexBasicauth: 'Middleware de autenticação Basic para ntex.',
    ntexRatelimiter: 'Middleware de limitação de taxa para ntex.',
    qcl: 'Query Check Language, uma pequena linguagem de expressões para verificações de acesso.',
    webdavClient: 'Cliente WebDAV, um fork mantido de webdav_client.',
    exaGo: 'SDK Go para a API de busca Exa.',
    seaGlass: 'Sistema de design em estilo vidro.',
  },
  footer: {
    blog: 'Blog',
    status: 'Status',
    privacy: 'Privacidade',
    terms: 'Termos',
    sponsor: 'Patrocinar',
  },
  privacy: {
    title: 'Política de privacidade — lollipopkit',
    description:
      'Como lollipopkit.com e os apps da lollipopkit tratam seus dados, incluindo dados de usuário do Google.',
  },
  terms: {
    title: 'Termos de serviço — lollipopkit',
    description:
      'Termos de serviço, política de reembolso e política de cancelamento para lollipopkit.com e serviços da LOLLIPOPKIT LLC.',
  },
  sponsor: {
    title: 'Patrocinar — lollipopkit',
    description: 'Patrocine os apps e ferramentas open source da lollipopkit.',
    heading: 'Patrocinar',
    intro:
      'Os apps e ferramentas da lollipopkit (como ServerBox, MosaicIt, MMetrics e MFuse) são de código aberto. Patrocínios voluntários ajudam a financiar o desenvolvimento contínuo.',
    sponsors: 'Patrocinadores',
    alipay: 'Alipay',
    verifying: 'Verificando…',
    thanks: 'Obrigado por patrocinar a lollipopkit.',
    checkoutError: 'Não foi possível iniciar o checkout do Stripe. Tente novamente.',
    rateLimited: 'Muitas solicitações. Tente novamente em um minuto.',
    notePrefix:
      'Patrocínio voluntário — não é uma doação beneficente dedutível de impostos. Para reembolsos ou dúvidas, contate ',
    noteSuffix: '.',
  },
}

export default pt
