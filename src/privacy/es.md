<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# Política de privacidad

Fecha de entrada en vigor: 24 de diciembre de 2026. Esta traducción es solo informativa; en caso de discrepancia, prevalece la versión en inglés.

Esta política cubre el sitio web lollipopkit.com y las aplicaciones publicadas por lollipopkit. Una aplicación que tenga su propia política de privacidad, indicada en [Políticas de privacidad de las aplicaciones](#app-privacy-policies), se describe allí por completo; esa política prevalece para la aplicación.

## Este sitio web

- lollipopkit.com no establece cookies propias ni contiene analíticas, publicidad ni seguimiento.
- El idioma que eliges se guarda en el almacenamiento local de tu navegador y nunca se envía a ningún sitio.
- El sitio está alojado en Cloudflare Workers y D1. Cloudflare procesa datos de las solicitudes, como tu dirección IP y el agente de usuario del navegador, para servir y proteger el sitio (incluida la verificación de Turnstile en `/sponsor`), según se describe en la [política de privacidad de Cloudflare](https://www.cloudflare.com/privacypolicy/).
- Si patrocinas mediante Stripe en `/sponsor`, los datos de pago los procesa [Stripe](https://stripe.com/privacy). lollipopkit solo guarda el importe, la moneda, la fecha, el nombre visible opcional que indiques voluntariamente (o `Anonymous` si lo dejas vacío) y un comentario opcional para mostrarlos en la lista pública de patrocinadores.

## Datos de usuario de Google

Las siguientes aplicaciones de lollipopkit acceden a datos de usuario de Google mediante las API de Google:

- **MFuse** (macOS) solicita `https://www.googleapis.com/auth/drive` para montar tu Google Drive en Finder, y lee el nombre y la dirección de correo de tu cuenta de Google para identificar la conexión. Todos estos datos se procesan únicamente en tu Mac y nunca se envían a lollipopkit ni a terceros; MFuse no genera datos agregados ni anonimizados a partir de ellos. Las solicitudes a Google usan HTTPS, los tokens de OAuth se guardan en el llavero de macOS y los datos de archivos en caché permanecen en el contenedor App Group local de MFuse hasta que eliminas la conexión. Eliminar un archivo en la carpeta montada lo elimina de forma permanente de Google Drive. Detalles: [política de privacidad de MFuse](https://mfuse.lollipopkit.com/privacy.html).

Para cada aplicación indicada arriba, lollipopkit:

- usa los datos de usuario de Google solo para ofrecer las funciones que el usuario solicita en esa aplicación;
- no transfiere datos de usuario de Google a lollipopkit ni a terceros;
- no usa datos de usuario de Google para publicidad y no los vende;
- no permite que ninguna persona lea datos de usuario de Google;
- no usa datos de usuario de Google para desarrollar, mejorar o entrenar modelos generalizados o no personalizados de IA o aprendizaje automático.

El uso y la transferencia por parte de estas aplicaciones de la información recibida de las API de Google cumplen la [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), incluidos los requisitos de Uso limitado. Ninguna otra aplicación de lollipopkit accede a datos de usuario de Google; una aplicación que lo haga en el futuro se indicará aquí antes de solicitar acceso.

Puedes revocar el acceso de una aplicación a tu cuenta de Google en cualquier momento en [myaccount.google.com/connections](https://myaccount.google.com/connections).

<h2 id="app-privacy-policies">Políticas de privacidad de las aplicaciones</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## Cambios

Los cambios en esta política se publican en esta página con una fecha de entrada en vigor actualizada.

## Contacto

`lollipopkit.com` es operado por **LOLLIPOPKIT LLC**. Para consultas de privacidad o para solicitar la edición o eliminación de tu nombre visible o comentario en `/sponsor` (o cualquier otra solicitud sobre tus datos), escribe a [support@lollipopkit.com](mailto:support@lollipopkit.com) o abre una incidencia en el repositorio correspondiente en [github.com/lollipopkit](https://github.com/lollipopkit).
