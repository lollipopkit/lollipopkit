<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# 개인정보처리방침

시행일: 2026년 12월 24일. 이 번역본은 참고용이며 차이가 있는 경우 영문본이 우선합니다.

본 방침은 lollipopkit.com 웹사이트와 lollipopkit이 배포하는 앱에 적용됩니다. [앱 개인정보처리방침](#app-privacy-policies)에 명시된 앱은 별도의 방침을 가지며 해당 앱에 대해서는 그 방침이 우선합니다.

## 본 웹사이트

- lollipopkit.com 자체는 쿠키를 설정하지 않으며 분석, 광고 또는 추적 도구를 포함하지 않습니다.
- 선택한 언어는 브라우저의 로컬 스토리지에 저장되며 외부로 전송되지 않습니다.
- 본 사이트는 Cloudflare Workers와 D1에서 호스팅됩니다. Cloudflare는 사이트 제공 및 보호(`/sponsor`의 Turnstile 검증 포함)를 위해 IP 주소와 브라우저 User-Agent 같은 요청 데이터를 처리하며, 자세한 내용은 [Cloudflare 개인정보처리방침](https://www.cloudflare.com/privacypolicy/)을 참고하세요.
- `/sponsor`에서 Stripe를 통해 후원하는 경우 결제 정보는 [Stripe](https://stripe.com/privacy)가 처리합니다. lollipopkit은 공개 후원자 목록 표시를 위해 금액, 통화, 타임스탬프, 자발적으로 입력한 표시 이름(미입력 시 `Anonymous`) 및 선택적 코멘트만 저장합니다.

## Google 사용자 데이터

다음 lollipopkit 앱은 Google API를 통해 Google 사용자 데이터에 접근합니다:

- **MFuse**(macOS)는 Finder에 Google Drive를 마운트하기 위해 `https://www.googleapis.com/auth/drive` 권한을 요청하며, 연결 표시를 위해 Google 계정 이름과 이메일 주소를 읽습니다. 이 데이터는 사용자의 Mac에서만 처리되며 lollipopkit 또는 제3자에게 전송되지 않고, MFuse가 이로부터 집계 또는 익명화 데이터를 생성하지도 않습니다. Google 요청에는 HTTPS가 사용되고, OAuth 토큰은 macOS 키체인에 저장되며, 캐시된 파일 데이터는 연결을 제거할 때까지 로컬 App Group 컨테이너에 유지됩니다. 마운트된 폴더에서 파일을 삭제하면 Google Drive에서도 영구 삭제됩니다. 세부 정보: [MFuse 개인정보처리방침](https://mfuse.lollipopkit.com/privacy.html).

위 앱들에 대해 lollipopkit은 다음을 준수합니다:

- 사용자가 해당 앱에서 요청한 기능을 제공하기 위해서만 Google 사용자 데이터를 사용합니다;
- Google 사용자 데이터를 lollipopkit 또는 제3자에게 전송하지 않습니다;
- Google 사용자 데이터를 광고에 사용하거나 판매하지 않습니다;
- 어느 누구도 Google 사용자 데이터를 열람하도록 허용하지 않습니다;
- 범용 또는 비개인화 AI·머신러닝 모델의 개발, 개선, 학습에 Google 사용자 데이터를 사용하지 않습니다.

Google API로부터 수신한 정보의 사용 및 전송은 Limited Use 요구 사항을 포함한 [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)를 준수합니다. 다른 어떤 lollipopkit 앱도 Google 사용자 데이터에 접근하지 않으며, 향후 접근하는 앱이 추가될 경우 권한을 요청하기 전에 본 페이지에 기재됩니다.

언제든지 [myaccount.google.com/connections](https://myaccount.google.com/connections)에서 앱의 Google 계정 접근 권한을 철회할 수 있습니다.

<h2 id="app-privacy-policies">앱 개인정보처리방침</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## 변경 사항

본 방침의 변경 사항은 업데이트된 시행일과 함께 본 페이지에 게시됩니다.

## 문의

`lollipopkit.com`은 **LOLLIPOPKIT LLC**가 운영합니다. 개인정보 관련 문의나 `/sponsor` 목록의 표시 이름 또는 코멘트 수정/삭제 요청(및 기타 데이터 권리 행사 요청)은 [support@lollipopkit.com](mailto:support@lollipopkit.com)으로 이메일을 보내거나 [github.com/lollipopkit](https://github.com/lollipopkit)의 해당 저장소에 이슈를 등록해 주세요.
