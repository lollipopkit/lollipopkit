// TODO: machine translation, not yet reviewed by a native speaker.
import type { Translation } from '../i18n-types.js'

const ru: Translation = {
  meta: {
    lang: 'ru',
    dir: 'ltr',
    title: 'lollipopkit — приложения и инструменты',
    description:
      'Приложения, инструменты и библиотеки с открытым исходным кодом от lollipopkit: ServerBox для серверов, MMetrics и MFuse для Mac и многое другое.',
  },
  nav: {
    apps: 'Приложения',
    tools: 'Инструменты',
    libraries: 'Библиотеки',
    languageLabel: 'Язык',
  },
  hero: {
    title: 'Приложения и инструменты от lollipopkit.',
    subtitle:
      'Набор серверных инструментов для любых платформ, нативные утилиты для Mac, а также вспомогательные инструменты и библиотеки. Всё с открытым исходным кодом на GitHub.',
    primaryAction: 'Смотреть приложения',
  },
  links: {
    website: 'Сайт',
    source: 'Исходный код',
  },
  filters: {
    label: 'Фильтр проектов',
    language: 'Язык программирования',
    license: 'Лицензия',
    sort: 'Сортировка',
    all: 'Все',
    noLicense: 'Без лицензии',
    sortDefault: 'По умолчанию',
    sortName: 'По названию',
    reset: 'Сбросить',
    empty: 'Нет проектов, соответствующих фильтрам.',
  },
  apps: {
    title: 'Приложения',
    serverbox: {
      tagline: 'Мониторинг серверов и набор утилит.',
      description:
        'Графики CPU, датчиков, GPU и других метрик, а также SSH-терминал, SFTP, Docker, процессы, службы и S.M.A.R.T. в одном приложении.',
    },
    mosaicit: {
      tagline: 'Локальное скрытие конфиденциальных данных на скриншотах и фото.',
      description:
        'Обнаруживает имена, телефоны, адреса, документы, QR-коды, лица и другое без OCR и сети, с пятью необратимыми стилями и Rust CLI.',
    },
    mmetrics: {
      tagline: 'Системный монитор Apple Silicon в строке меню.',
      description:
        'Кластеры CPU, GPU, энергопотребление, температура, память, батарея, сеть и диск из нативных интерфейсов macOS.',
    },
    mfuse: {
      tagline: 'Удалённые хранилища в Finder.',
      description:
        'Монтирует SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox и OneDrive через File Provider.',
    },
    llmbox: {
      tagline: 'Сторонний клиент для API Anthropic, OpenAI и Gemini.',
      description:
        'Текстовый, графический и аудиочат, синхронизация через WebDAV или iCloud и импорт экспортов ChatGPT. В разработке.',
    },
  },
  tools: {
    title: 'Инструменты',
    lk: 'Лёгкий язык программирования на Rust с виртуальной машиной и нативным компилятором.',
    liquidGlass: 'Эффекты жидкого стекла и преломления для React, Svelte и Vue.',
    exedevCli: 'Неофициальный CLI для exe.dev.',
    agentSkills: 'Навыки агентов для TrailBase, handoffs, связанной документации и другого.',
    piModelsMetadata: 'Расширение Pi со списком моделей провайдера и метаданными OpenRouter.',
    utilsFish: 'Утилиты fish shell для архивов и администрирования системы.',
  },
  libraries: {
    title: 'Библиотеки',
    flLib: 'Общая библиотека для перечисленных выше Flutter-приложений.',
    redfish: 'Клиент для DMTF Redfish API серверных BMC.',
    imageHash: 'Хэши изображений для поиска дубликатов и похожих картинок.',
    ntexBasicauth: 'Middleware для Basic-аутентификации в ntex.',
    ntexRatelimiter: 'Middleware для ограничения частоты запросов в ntex.',
    qcl: 'Query Check Language — компактный язык выражений для проверки прав доступа.',
    webdavClient: 'WebDAV-клиент, поддерживаемый форк webdav_client.',
    exaGo: 'Go SDK для поискового API Exa.',
    seaGlass: 'Дизайн-система в стеклянном стиле.',
  },
  footer: {
    blog: 'Блог',
    status: 'Статус',
    privacy: 'Конфиденциальность',
    terms: 'Условия',
    sponsor: 'Поддержать',
  },
  privacy: {
    title: 'Политика конфиденциальности — lollipopkit',
    description:
      'Как lollipopkit.com и приложения lollipopkit обрабатывают ваши данные, включая данные пользователей Google.',
  },
  terms: {
    title: 'Условия использования — lollipopkit',
    description:
      'Условия использования, политика возврата и отмены подписок для lollipopkit.com и сервисов LOLLIPOPKIT LLC.',
  },
  sponsor: {
    title: 'Поддержать — lollipopkit',
    description: 'Поддержите разработку открытых приложений и инструментов lollipopkit.',
    heading: 'Поддержать',
    intro:
      'Приложения и инструменты lollipopkit (включая ServerBox, MosaicIt, MMetrics и MFuse) имеют открытый исходный код. Добровольное спонсорство помогает финансировать их развитие и поддержку.',
    sponsors: 'Спонсоры',
    alipay: 'Alipay',
    verifying: 'Проверка…',
    thanks: 'Спасибо за поддержку lollipopkit.',
    checkoutError: 'Не удалось открыть оплату Stripe. Попробуйте ещё раз.',
    rateLimited: 'Слишком много запросов. Повторите попытку через минуту.',
    notePrefix:
      'Добровольное спонсорство — не благотворительное пожертвование с налоговым вычетом. По вопросам возврата обращайтесь на ',
    noteSuffix: '.',
  },
}

export default ru
