# Privacy Policy

Effective date: December 24, 2026

This policy covers the website lollipopkit.com and the apps published by lollipopkit. An app that has a privacy policy of its own, listed under [App privacy policies](#app-privacy-policies), is described there in full; that policy takes precedence for the app.

## This website

- lollipopkit.com sets no cookies of its own and contains no analytics, advertising, or tracking.
- The language you choose is stored in your browser's local storage and never sent anywhere.
- The site is hosted on Cloudflare Workers and D1. Cloudflare processes request data such as your IP address and browser user agent to deliver and protect the site (including Turnstile verification on `/sponsor`), as described in [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).
- If you sponsor via Stripe on `/sponsor`, payment details are processed by [Stripe](https://stripe.com/privacy). lollipopkit stores only the sponsorship amount, currency, timestamp, optional display name you voluntarily enter (or `Anonymous` if left blank), and optional comment to show on the public sponsor list.

## Google user data

The following lollipopkit apps access Google user data through Google APIs:

- **MFuse** (macOS) requests `https://www.googleapis.com/auth/drive` to mount your Google Drive in Finder, and reads your Google account name and email address to label the connection. All of this data is processed only on your Mac and is never sent to lollipopkit or any third party; MFuse creates no aggregated or anonymized data from it. Requests to Google use HTTPS, OAuth tokens are stored in the macOS Keychain, and cached file data stays in MFuse's local App Group container until you remove the connection. Deleting a file in the mounted folder deletes it permanently from Google Drive. Details: [MFuse privacy policy](https://mfuse.lollipopkit.com/privacy.html).

For every app listed above, lollipopkit:

- uses Google user data only to provide the features the user requests in that app;
- does not transfer Google user data to lollipopkit or to any third party;
- does not use Google user data for advertising, and does not sell it;
- does not allow any person to read Google user data;
- does not use Google user data to develop, improve, or train generalized or non-personalized AI or machine-learning models.

The use and transfer of information received from Google APIs by these apps adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. No other lollipopkit app accesses Google user data; an app that does in the future will be listed here before it requests access.

You can revoke an app's access to your Google account at any time at [myaccount.google.com/connections](https://myaccount.google.com/connections).

<h2 id="app-privacy-policies">App privacy policies</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## Changes

Changes to this policy are published on this page with an updated effective date.

## Contact

`lollipopkit.com` is operated by **LOLLIPOPKIT LLC**. For privacy questions, or to request editing or deletion of your display name or comment on `/sponsor` (or any other data rights request), email [support@lollipopkit.com](mailto:support@lollipopkit.com) or open an issue in the relevant repository at [github.com/lollipopkit](https://github.com/lollipopkit).
