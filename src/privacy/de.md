<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# Datenschutzerklärung

Stand: 24. Dezember 2026. Diese Übersetzung dient nur zur Information; bei Abweichungen gilt die englische Fassung.

Diese Erklärung gilt für die Website lollipopkit.com und die von lollipopkit veröffentlichten Apps. Hat eine App eine eigene Datenschutzerklärung unter [Datenschutzerklärungen der Apps](#app-privacy-policies), gilt diese vorrangig für die jeweilige App.

## Diese Website

- lollipopkit.com setzt selbst keine Cookies und enthält weder Analysen noch Werbung oder Tracking.
- Die gewählte Sprache wird ausschließlich im Local Storage deines Browsers gespeichert und nirgendwohin übertragen.
- Die Website wird auf Cloudflare Workers und D1 gehostet. Cloudflare verarbeitet Anfragedaten wie IP-Adresse und Browser-User-Agent zur Auslieferung und Absicherung (einschließlich Turnstile-Prüfung auf `/sponsor`), wie in der [Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/) beschrieben.
- Wenn du über Stripe auf `/sponsor` sponserst, verarbeitet [Stripe](https://stripe.com/privacy) die Zahlungsdaten. lollipopkit speichert ausschließlich Betrag, Währung, Zeitstempel, den optional freiwillig angegebenen Anzeigenamen (oder `Anonymous`, falls leer) sowie einen optionalen Kommentar für die öffentliche Sponsorenliste.

## Google-Nutzerdaten

Folgende lollipopkit-Apps greifen über Google-APIs auf Google-Nutzerdaten zu:

- **MFuse** (macOS) fordert `https://www.googleapis.com/auth/drive` an, um Google Drive im Finder einzubinden, und liest Namen sowie E-Mail-Adresse des Google-Kontos zur Kennzeichnung der Verbindung. Alle Daten werden ausschließlich lokal auf deinem Mac verarbeitet und niemals an lollipopkit oder Dritte übertragen; MFuse erstellt daraus weder aggregierte noch anonymisierte Daten. Anfragen an Google erfolgen über HTTPS, OAuth-Tokens liegen im macOS-Schlüsselbund und zwischengespeicherte Dateien verbleiben bis zum Entfernen der Verbindung im lokalen App-Group-Container. Das Löschen einer Datei im eingebundenen Ordner löscht sie dauerhaft in Google Drive. Details: [MFuse-Datenschutzerklärung](https://mfuse.lollipopkit.com/privacy.html).

Für jede oben genannte App gilt:

- Google-Nutzerdaten werden ausschließlich für die vom Nutzer angeforderten Funktionen der App verwendet;
- es erfolgt keine Übermittlung an lollipopkit oder Dritte;
- keine Nutzung für Werbung und kein Verkauf;
- kein menschlicher Zugriff auf Google-Nutzerdaten;
- keine Nutzung zum Entwickeln, Verbessern oder Trainieren allgemeiner oder nicht personalisierter KI- oder ML-Modelle.

Die Nutzung und Übermittlung von über Google-APIs erhaltenen Informationen durch diese Apps entspricht der [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy) einschließlich der Limited-Use-Anforderungen. Keine andere lollipopkit-App greift auf Google-Nutzerdaten zu; jede künftige App wird hier aufgeführt, bevor sie Zugriff anfordert.

Du kannst den Zugriff jederzeit unter [myaccount.google.com/connections](https://myaccount.google.com/connections) widerrufen.

<h2 id="app-privacy-policies">Datenschutzerklärungen der Apps</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## Änderungen

Änderungen dieser Erklärung werden mit aktualisiertem Datum auf dieser Seite veröffentlicht.

## Kontakt

`lollipopkit.com` wird von **LOLLIPOPKIT LLC** betrieben. Bei Datenschutzfragen oder zur Änderung/Löschung deines Anzeigenamens oder Kommentars auf `/sponsor` (sowie für sonstige Datenschutzanfragen) sende eine E-Mail an [support@lollipopkit.com](mailto:support@lollipopkit.com) oder eröffne ein Issue im jeweiligen Repository unter [github.com/lollipopkit](https://github.com/lollipopkit).
