// TODO: machine translation, not yet reviewed by a native speaker.
import type { Translation } from '../i18n-types.js'

const ja: Translation = {
  meta: {
    lang: 'ja',
    dir: 'ltr',
    title: 'lollipopkit — アプリとツール',
    description:
      'lollipopkit のオープンソースアプリ・ツール・ライブラリ：サーバー管理の ServerBox、Mac 向けの MMetrics や MFuse など。',
  },
  nav: {
    apps: 'アプリ',
    tools: 'ツール',
    libraries: 'ライブラリ',
    languageLabel: '言語',
  },
  hero: {
    title: 'lollipopkit のアプリとツール。',
    subtitle:
      'マルチプラットフォームのサーバーツールボックス、Mac 向けネイティブユーティリティ、そしてそれらを支えるツールとライブラリ。すべて GitHub でオープンソース公開中。',
    primaryAction: 'アプリを見る',
  },
  links: {
    website: '公式サイト',
    source: 'ソースコード',
  },
  filters: {
    label: 'プロジェクトを絞り込む',
    language: 'プログラミング言語',
    license: 'ライセンス',
    sort: '並び替え',
    all: 'すべて',
    noLicense: 'ライセンスなし',
    sortDefault: 'デフォルト',
    sortName: '名前順',
    reset: 'リセット',
    empty: '条件に一致するプロジェクトがありません。',
  },
  apps: {
    title: 'アプリ',
    serverbox: {
      tagline: 'サーバーステータスとツールボックス。',
      description:
        'CPU・センサー・GPU などのステータスグラフに加え、SSH ターミナル、SFTP、Docker、プロセス、サービス、S.M.A.R.T. を 1 つのアプリに統合。',
    },
    mosaicit: {
      tagline: 'スクリーンショットや写真のオンデバイス匿名化ツール。',
      description:
        'OCR やネットワーク通信なしで氏名・電話番号・住所・ID・QR コード・顔などを検出し、5 種類の不可逆マスクと Rust CLI を提供。',
    },
    mmetrics: {
      tagline: 'メニューバー常駐の Apple Silicon システムモニター。',
      description:
        'macOS ネイティブ API から CPU クラスタ、GPU、電力、温度、メモリ、バッテリー、ネットワーク、ディスク情報を読み取ります。',
    },
    mfuse: {
      tagline: 'Finder でリモートストレージをマウント。',
      description:
        'File Provider 経由で SFTP、S3、WebDAV、SMB、FTP、NFS、Google Drive、Dropbox、OneDrive をマウント。',
    },
    llmbox: {
      tagline: 'Anthropic / OpenAI / Gemini API 用サードパーティクライアント。',
      description:
        'テキスト・画像・音声チャット、WebDAV / iCloud 同期、ChatGPT エクスポートのインポートに対応。開発中。',
    },
  },
  tools: {
    title: 'ツール',
    lk: 'Rust 製の軽量プログラミング言語。VM とネイティブコンパイラバックエンドを搭載。',
    liquidGlass: 'React・Svelte・Vue 向けの Liquid Glass / 屈折エフェクト。',
    exedevCli: 'exe.dev の非公式 CLI。',
    agentSkills: 'TrailBase、handoff、linked docs など向けの Agent Skills。',
    piModelsMetadata: 'プロバイダーのモデル一覧を取得し OpenRouter メタデータを付与する Pi 拡張機能。',
    utilsFish: 'アーカイブ操作やシステム管理向けの fish shell ユーティリティ。',
  },
  libraries: {
    title: 'ライブラリ',
    flLib: '上記 Flutter アプリ向けの共通ライブラリ。',
    redfish: 'サーバー BMC が公開する DMTF Redfish API 用クライアント。',
    imageHash: '重複・類似画像の検出に使う画像ハッシュライブラリ。',
    ntexBasicauth: 'ntex 用 Basic 認証ミドルウェア。',
    ntexRatelimiter: 'ntex 用レート制限ミドルウェア。',
    qcl: 'Query Check Language：アクセス制御チェック用の軽量式言語。',
    webdavClient: '継続メンテナンスされている webdav_client のフォーク。',
    exaGo: 'Exa 検索 API 向け Go SDK。',
    seaGlass: 'ガラス調デザインシステム。',
  },
  footer: {
    blog: 'ブログ',
    status: 'ステータス',
    privacy: 'プライバシー',
    terms: '利用規約',
    sponsor: 'スポンサー',
  },
  privacy: {
    title: 'プライバシーポリシー — lollipopkit',
    description:
      'lollipopkit.com と lollipopkit のアプリにおけるデータ（Google ユーザーデータを含む）の取り扱いについて。',
  },
  terms: {
    title: '利用規約 — lollipopkit',
    description:
      'lollipopkit.com および LOLLIPOPKIT LLC のサービスに関する利用規約・返金ポリシー・解約ポリシー。',
  },
  sponsor: {
    title: 'スポンサー — lollipopkit',
    description: 'lollipopkit のオープンソースアプリとツールの開発をスポンサーとして支援。',
    heading: 'スポンサー',
    intro:
      'lollipopkit のアプリとツール（ServerBox、MosaicIt、MMetrics、MFuse など）はオープンソースです。任意のスポンサーシップは継続的な開発と保守の支えになります。',
    sponsors: 'スポンサー一覧',
    alipay: 'Alipay',
    verifying: '確認中…',
    thanks: 'lollipopkit へのご支援ありがとうございます。',
    checkoutError: 'Stripe チェックアウトを開始できませんでした。しばらくしてから再度お試しください。',
    rateLimited: 'リクエストが多すぎます。1 分ほど待ってから再度お試しください。',
    notePrefix:
      '任意のご支援であり、税控除対象の寄付ではありません。返金やお問い合わせは ',
    noteSuffix: ' までご連絡ください。',
  },
}

export default ja
