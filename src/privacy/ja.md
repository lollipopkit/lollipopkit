<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# プライバシーポリシー

発効日：2026年12月24日。本翻訳は参考用であり、相違がある場合は英語版が優先されます。

本ポリシーはウェブサイト lollipopkit.com および lollipopkit が公開するアプリに適用されます。[アプリのプライバシーポリシー](#app-privacy-policies)に記載されたアプリには独自のポリシーがあり、そのアプリについてはそちらが優先されます。

## 本ウェブサイト

- lollipopkit.com 自体は Cookie を設定せず、アクセス解析・広告・トラッキングを一切含みません。
- 選択した言語はブラウザのローカルストレージに保存され、外部へ送信されることはありません。
- 本サイトは Cloudflare Workers および D1 上でホストされています。Cloudflare はサイトの配信と保護（`/sponsor` での Turnstile 検証を含む）のために IP アドレスやブラウザの User-Agent などのリクエストデータを処理します。詳細は [Cloudflare プライバシーポリシー](https://www.cloudflare.com/privacypolicy/) をご覧ください。
- `/sponsor` で Stripe 経由のスポンサーシップを行う場合、決済情報は [Stripe](https://stripe.com/privacy) により処理されます。lollipopkit は公開スポンサー一覧への表示を目的として、金額・通貨・タイムスタンプ、任意で入力された表示名（未入力の場合は `Anonymous`）、および任意のコメントのみを保存します。

## Google ユーザーデータ

以下の lollipopkit アプリは Google API を通じて Google ユーザーデータにアクセスします：

- **MFuse**（macOS）は Finder に Google Drive をマウントするため `https://www.googleapis.com/auth/drive` を要求し、接続表示用に Google アカウント名とメールアドレスを読み取ります。これらのデータはすべてお使いの Mac 上でのみ処理され、lollipopkit や第三者へ送信されることはありません。MFuse がこれらから集計データや匿名化データを作成することもありません。Google への通信は HTTPS を使用し、OAuth トークンは macOS キーチェーンに保存され、キャッシュデータは接続を削除するまでローカルの App Group コンテナに保持されます。マウント済みフォルダ内のファイル削除は Google Drive 上からも完全に削除されます。詳細：[MFuse プライバシーポリシー](https://mfuse.lollipopkit.com/privacy.html)。

上記の各アプリにおいて、lollipopkit は以下を遵守します：

- ユーザーが当該アプリ内で要求した機能を提供するためだけに Google ユーザーデータを使用します；
- Google ユーザーデータを lollipopkit や第三者へ転送しません；
- Google ユーザーデータを広告に利用したり販売したりしません；
- 誰にも Google ユーザーデータを閲覧させません；
- 汎用または非パーソナライズな AI・機械学習モデルの開発・改善・学習に Google ユーザーデータを使用しません。

これらのアプリによる Google API から取得した情報の利用および転送は、Limited Use 要件を含む [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy) に準拠します。他の lollipopkit アプリは Google ユーザーデータにアクセスしません。将来アクセスするアプリが追加される場合は、アクセスを要求する前に本ページに記載されます。

[myaccount.google.com/connections](https://myaccount.google.com/connections) からいつでも Google アカウントへのアクセス権を取り消すことができます。

<h2 id="app-privacy-policies">アプリのプライバシーポリシー</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## 変更

本ポリシーの変更は、発効日を更新のうえ本ページに公開されます。

## お問い合わせ

`lollipopkit.com` は **LOLLIPOPKIT LLC** が運営しています。プライバシーに関するお問い合わせや、`/sponsor` 一覧の表示名・コメントの変更・削除依頼（その他のデータ権利に関する請求を含む）は [support@lollipopkit.com](mailto:support@lollipopkit.com) へご連絡いただくか、[github.com/lollipopkit](https://github.com/lollipopkit) の該当リポジトリで issue を作成してください。
