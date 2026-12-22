// TODO: machine translation, not yet reviewed by a native speaker.
import type { Translation } from '../i18n-types.js'

const ko: Translation = {
  meta: {
    lang: 'ko',
    dir: 'ltr',
    title: 'lollipopkit — 앱 및 도구',
    description:
      'lollipopkit의 오픈소스 앱, 도구 및 라이브러리: 서버 관리를 위한 ServerBox, Mac용 MMetrics 및 MFuse 등.',
  },
  nav: {
    apps: '앱',
    tools: '도구',
    libraries: '라이브러리',
    languageLabel: '언어',
  },
  hero: {
    title: 'lollipopkit의 앱과 도구.',
    subtitle:
      '모든 플랫폼을 위한 서버 툴박스, Mac용 네이티브 유틸리티, 그리고 이를 뒷받침하는 도구와 라이브러리. 모두 GitHub에 오픈소스로 공개되어 있습니다.',
    primaryAction: '앱 보기',
  },
  links: {
    website: '웹사이트',
    source: '소스 코드',
  },
  filters: {
    label: '프로젝트 필터',
    language: '프로그래밍 언어',
    license: '라이선스',
    sort: '정렬',
    all: '전체',
    noLicense: '라이선스 없음',
    sortDefault: '기본순',
    sortName: '이름순',
    reset: '초기화',
    empty: '조건에 맞는 프로젝트가 없습니다.',
  },
  apps: {
    title: '앱',
    serverbox: {
      tagline: '서버 상태 모니터링 및 툴박스.',
      description:
        'CPU, 센서, GPU 등의 상태 차트와 SSH 터미널, SFTP, Docker, 프로세스, 서비스, S.M.A.R.T.를 하나의 앱에 통합했습니다.',
    },
    mosaicit: {
      tagline: '스크린샷과 사진을 위한 온디바이스 개인정보 가림 도구.',
      description:
        'OCR이나 네트워크 연결 없이 이름, 전화번호, 주소, 신분증, QR 코드, 얼굴 등을 감지하며 5가지 비가역 마스킹 스타일과 Rust CLI를 제공합니다.',
    },
    mmetrics: {
      tagline: '메뉴 막대용 Apple Silicon 시스템 모니터.',
      description:
        'macOS 네이티브 인터페이스로 CPU 클러스터, GPU, 전력, 온도, 메모리, 배터리, 네트워크 및 디스크 정보를 읽어옵니다.',
    },
    mfuse: {
      tagline: 'Finder에서 원격 스토리지 마운트.',
      description:
        'File Provider를 통해 SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive, Dropbox 및 OneDrive를 마운트합니다.',
    },
    llmbox: {
      tagline: 'Anthropic / OpenAI / Gemini API용 서드파티 클라이언트.',
      description:
        '텍스트, 이미지, 오디오 채팅과 WebDAV / iCloud 동기화, ChatGPT 내보내기 가져오기를 지원합니다. 개발 중입니다.',
    },
  },
  tools: {
    title: '도구',
    lk: 'VM과 네이티브 컴파일러 백엔드를 갖춘 Rust 기반 경량 프로그래밍 언어.',
    liquidGlass: 'React, Svelte, Vue용 리퀴드 글래스 / 굴절 효과.',
    exedevCli: 'exe.dev 비공식 CLI.',
    agentSkills: 'TrailBase, handoff, linked docs 등을 위한 Agent Skills.',
    piModelsMetadata: '공급자 모델 목록을 조회하고 OpenRouter 메타데이터를 추가하는 Pi 확장 프로그램.',
    utilsFish: '아카이브 및 시스템 관리를 위한 fish shell 유틸리티.',
  },
  libraries: {
    title: '라이브러리',
    flLib: '위 Flutter 앱들을 위한 공용 라이브러리.',
    redfish: '서버 BMC가 제공하는 DMTF Redfish API용 클라이언트.',
    imageHash: '중복 및 유사 이미지를 찾기 위한 이미지 해시 라이브러리.',
    ntexBasicauth: 'ntex용 Basic 인증 미들웨어.',
    ntexRatelimiter: 'ntex용 요청 속도 제한 미들웨어.',
    qcl: 'Query Check Language, 접근 제어 검사를 위한 경량 표현식 언어.',
    webdavClient: '지속적으로 유지 관리되는 webdav_client 포크.',
    exaGo: 'Exa 검색 API용 Go SDK.',
    seaGlass: '글래스 스타일 디자인 시스템.',
  },
  footer: {
    blog: '블로그',
    status: '상태',
    privacy: '개인정보처리방침',
    terms: '이용약관',
    sponsor: '후원',
  },
  privacy: {
    title: '개인정보처리방침 — lollipopkit',
    description:
      'lollipopkit.com 및 lollipopkit 앱이 Google 사용자 데이터를 포함한 데이터를 처리하는 방법.',
  },
  terms: {
    title: '이용약관 — lollipopkit',
    description:
      'lollipopkit.com 및 LOLLIPOPKIT LLC 서비스의 이용약관, 환불 정책 및 구독 해지 정책.',
  },
  sponsor: {
    title: '후원 — lollipopkit',
    description: 'lollipopkit의 오픈소스 앱과 도구 개발을 후원합니다.',
    heading: '후원',
    intro:
      'lollipopkit의 앱과 도구(ServerBox, MosaicIt, MMetrics, MFuse 등)는 오픈소스입니다. 자발적인 후원은 지속적인 개발과 유지 관리에 큰 도움이 됩니다.',
    sponsors: '후원자',
    alipay: 'Alipay',
    verifying: '확인 중…',
    thanks: 'lollipopkit을 후원해 주셔서 감사합니다.',
    checkoutError: 'Stripe 결제를 시작할 수 없습니다. 잠시 후 다시 시도해 주세요.',
    rateLimited: '요청이 너무 많습니다. 1분 후 다시 시도해 주세요.',
    notePrefix:
      '자발적 후원이며 세금 공제 대상 자선 기부가 아닙니다. 환불 또는 문의: ',
    noteSuffix: '.',
  },
}

export default ko
