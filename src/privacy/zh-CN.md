# 隐私政策

生效日期：2026 年 12 月 24 日。本译文仅供参考，如有出入，以英文版为准。

本政策适用于 lollipopkit.com 网站及 lollipopkit 发布的应用。在[应用隐私政策](#app-privacy-policies)中列出的应用另有完整的隐私政策，就该应用而言，以其自身的政策为准。

## 本网站

- lollipopkit.com 自身不设置 Cookie，不包含任何统计分析、广告或跟踪功能。
- 你选择的语言保存在浏览器的本地存储中，不会发送到任何地方。
- 本网站托管于 Cloudflare Workers 与 D1。Cloudflare 会为提供和保护网站（包括 `/sponsor` 页面的 Turnstile 验证）而处理请求数据，例如 IP 地址和浏览器 User-Agent，详见 [Cloudflare 隐私政策](https://www.cloudflare.com/privacypolicy/)。
- 如果你在 `/sponsor` 页面通过 Stripe 赞助，付款信息由 [Stripe](https://stripe.com/privacy) 处理；lollipopkit 仅保存赞助金额、币种、时间戳、你自愿填写的展示名称（留空则记为 `Anonymous`）及可选留言，用于在公开赞助者列表中展示。

## Google 用户数据

以下 lollipopkit 应用通过 Google API 访问 Google 用户数据：

- **MFuse**（macOS）请求 `https://www.googleapis.com/auth/drive` 权限，用于在 Finder 中挂载你的 Google Drive，并读取你的 Google 账户名称和邮箱地址以标识连接。上述数据只在你的 Mac 上处理，不会发送给 lollipopkit 或任何第三方；MFuse 不会基于这些数据生成聚合或匿名化数据。对 Google 的请求使用 HTTPS，OAuth token 存储在 macOS 钥匙串中，缓存的文件数据保存在 MFuse 本地的 App Group 容器中，直到你删除该连接。在挂载的文件夹中删除文件会将其从 Google Drive 中永久删除。详见 [MFuse 隐私政策](https://mfuse.lollipopkit.com/privacy.html)。

对于上面列出的每个应用，lollipopkit：

- 仅将 Google 用户数据用于提供用户在该应用中请求的功能；
- 不会将 Google 用户数据传输给 lollipopkit 或任何第三方；
- 不会将 Google 用户数据用于广告，也不会出售；
- 不允许任何人员读取 Google 用户数据；
- 不会将 Google 用户数据用于开发、改进或训练通用或非个性化的 AI 或机器学习模型。

这些应用对通过 Google API 获得的信息的使用和传输，遵守 [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)，包括其中的 Limited Use 要求。目前没有其他 lollipopkit 应用访问 Google 用户数据；今后如有应用需要访问，会在请求访问之前列入本页。

你可以随时在 [myaccount.google.com/connections](https://myaccount.google.com/connections) 撤销应用对你 Google 账户的访问权限。

<h2 id="app-privacy-policies">应用隐私政策</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## 变更

本政策的变更会发布在本页面并更新生效日期。

## 联系方式

`lollipopkit.com` 由 **LOLLIPOPKIT LLC** 运营。如对本政策有疑问，或需要修改/删除你在 `/sponsor` 公开榜单中的展示名称或留言（以及行使其他数据权利），请发送邮件至 [support@lollipopkit.com](mailto:support@lollipopkit.com)，或在相关应用的仓库中提交 issue（见 [github.com/lollipopkit](https://github.com/lollipopkit)）。
