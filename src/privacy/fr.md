<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# Politique de confidentialité

Date d’entrée en vigueur : 24 décembre 2026. Cette traduction est fournie à titre informatif ; en cas de divergence, la version anglaise prévaut.

Cette politique couvre le site lollipopkit.com et les applications publiées par lollipopkit. Lorsqu’une application dispose de sa propre politique listée sous [Politiques de confidentialité des applications](#app-privacy-policies), celle-ci prévaut pour cette application.

## Ce site web

- lollipopkit.com ne dépose aucun cookie propre et ne contient ni analyse d’audience, ni publicité, ni pistage.
- La langue choisie est enregistrée dans le stockage local de votre navigateur et n’est jamais envoyée ailleurs.
- Le site est hébergé sur Cloudflare Workers et D1. Cloudflare traite les données de requête telles que votre adresse IP et l’agent utilisateur pour servir et protéger le site (y compris la vérification Turnstile sur `/sponsor`), conformément à la [politique de confidentialité de Cloudflare](https://www.cloudflare.com/privacypolicy/).
- Si vous sponsorisez via Stripe sur `/sponsor`, les informations de paiement sont traitées par [Stripe](https://stripe.com/privacy). lollipopkit enregistre uniquement le montant, la devise, l’horodatage, le nom d’affichage facultatif que vous saisissez volontairement (ou `Anonymous` si laissé vide) et un commentaire facultatif afin de les afficher dans la liste publique des sponsors.

## Données utilisateur Google

Les applications lollipopkit suivantes accèdent aux données utilisateur Google via les API Google :

- **MFuse** (macOS) demande `https://www.googleapis.com/auth/drive` pour monter votre Google Drive dans le Finder, et lit le nom et l’adresse e-mail de votre compte Google afin d’identifier la connexion. Toutes ces données sont traitées uniquement sur votre Mac et ne sont jamais envoyées à lollipopkit ni à un tiers ; MFuse n’en crée aucune donnée agrégée ou anonymisée. Les requêtes vers Google utilisent HTTPS, les jetons OAuth sont stockés dans le trousseau macOS et le cache reste dans le conteneur App Group local jusqu’à la suppression de la connexion. Supprimer un fichier dans le dossier monté le supprime définitivement de Google Drive. Détails : [politique de confidentialité de MFuse](https://mfuse.lollipopkit.com/privacy.html).

Pour chaque application ci-dessus, lollipopkit :

- utilise les données utilisateur Google uniquement pour fournir les fonctionnalités demandées ;
- ne les transfère ni à lollipopkit ni à des tiers ;
- ne les utilise pas à des fins publicitaires et ne les vend pas ;
- n’autorise aucune lecture humaine de ces données ;
- ne les utilise pas pour développer, améliorer ou entraîner des modèles d’IA ou d’apprentissage automatique généralisés ou non personnalisés.

L’utilisation et le transfert par ces applications des informations reçues via les API Google respectent la [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), y compris les exigences d’utilisation limitée. Aucune autre application lollipopkit n’accède aux données utilisateur Google ; toute future application y accédant sera listée ici avant de demander l’accès.

Vous pouvez révoquer l’accès à tout moment sur [myaccount.google.com/connections](https://myaccount.google.com/connections).

<h2 id="app-privacy-policies">Politiques de confidentialité des applications</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## Modifications

Les modifications sont publiées sur cette page avec une date d’entrée en vigueur mise à jour.

## Contact

`lollipopkit.com` est exploité par **LOLLIPOPKIT LLC**. Pour toute question relative à la confidentialité ou pour demander la modification ou la suppression de votre nom affiché ou de votre commentaire sur `/sponsor` (ou exercer tout autre droit sur vos données), écrivez à [support@lollipopkit.com](mailto:support@lollipopkit.com) ou ouvrez une issue sur [github.com/lollipopkit](https://github.com/lollipopkit).
