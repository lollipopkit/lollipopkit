# 隱私政策

生效日期：2026 年 12 月 24 日。本譯文僅供參考，如有出入，以英文版為準。

本政策適用於 lollipopkit.com 網站及 lollipopkit 發布的應用。在[應用隱私政策](#app-privacy-policies)中列出的應用另有完整的隱私政策，就該應用而言，以其自身的政策為準。

## 本網站

- lollipopkit.com 自身不設定 Cookie，不包含任何統計分析、廣告或追蹤功能。
- 你選擇的語言儲存在瀏覽器的本機儲存空間中，不會傳送到任何地方。
- 本網站託管於 Cloudflare Workers 與 D1。Cloudflare 會為提供和保護網站（包括 `/sponsor` 頁面的 Turnstile 驗證）而處理請求資料，例如 IP 位址與瀏覽器 User-Agent，詳見 [Cloudflare 隱私政策](https://www.cloudflare.com/privacypolicy/)。
- 如果你在 `/sponsor` 頁面透過 Stripe 贊助，付款資訊由 [Stripe](https://stripe.com/privacy) 處理；lollipopkit 僅儲存贊助金額、幣別、時間戳記、你自願填寫的顯示名稱（留空則記為 `Anonymous`）及選填留言，用於在公開贊助者列表中展示。

## Google 使用者資料

以下 lollipopkit 應用透過 Google API 存取 Google 使用者資料：

- **MFuse**（macOS）請求 `https://www.googleapis.com/auth/drive` 權限，用於在 Finder 中掛載你的 Google Drive，並讀取你的 Google 帳戶名稱與電子郵件地址以標示連線。上述資料僅在你的 Mac 上處理，不會傳送給 lollipopkit 或任何第三方；MFuse 不會根據這些資料產生彙整或匿名化資料。對 Google 的請求使用 HTTPS，OAuth token 儲存在 macOS 鑰匙圈中，快取的檔案資料保留在 MFuse 本機的 App Group 容器中，直到你移除該連線。在掛載的資料夾中刪除檔案會將其從 Google Drive 中永久刪除。詳情見 [MFuse 隱私政策](https://mfuse.lollipopkit.com/privacy.html)。

對於上面列出的每個應用，lollipopkit：

- 僅將 Google 使用者資料用於提供使用者在該應用中請求的功能；
- 不會將 Google 使用者資料傳輸給 lollipopkit 或任何第三方；
- 不會將 Google 使用者資料用於廣告，也不會出售；
- 不允許任何人員讀取 Google 使用者資料；
- 不會將 Google 使用者資料用於開發、改進或訓練通用或非個人化的 AI 或機器學習模型。

這些應用對透過 Google API 取得資訊的使用與傳輸，遵守 [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)，包括其中的 Limited Use 要求。目前沒有其他 lollipopkit 應用存取 Google 使用者資料；今後如有應用需要存取，會在請求存取之前列入本頁。

你可以隨時在 [myaccount.google.com/connections](https://myaccount.google.com/connections) 撤銷應用對你 Google 帳戶的存取權限。

<h2 id="app-privacy-policies">應用隱私政策</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## 變更

本政策的變更會發布在本頁面並更新生效日期。

## 聯絡方式

`lollipopkit.com` 由 **LOLLIPOPKIT LLC** 營運。如對本政策有疑問，或需要修改／刪除你在 `/sponsor` 公開榜單中的顯示名稱或留言（以及行使其他資料權利），請寄信至 [support@lollipopkit.com](mailto:support@lollipopkit.com)，或在相關應用的倉庫中提交 issue（見 [github.com/lollipopkit](https://github.com/lollipopkit)）。
