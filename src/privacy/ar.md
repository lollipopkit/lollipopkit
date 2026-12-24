<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# سياسة الخصوصية

تاريخ السريان: 24 ديسمبر 2026. هذه الترجمة للعلم فقط؛ وفي حال وجود أي اختلاف، تكون النسخة الإنجليزية هي المعتمدة.

تنطبق هذه السياسة على موقع lollipopkit.com والتطبيقات التي تنشرها lollipopkit. التطبيق الذي له سياسة خصوصية خاصة به، مدرجة ضمن [سياسات خصوصية التطبيقات](#app-privacy-policies)، موصوف هناك بالكامل؛ وتكون تلك السياسة هي المعتمدة لذلك التطبيق.

## هذا الموقع

- لا يضع موقع lollipopkit.com نفسه أي ملفات تعريف ارتباط، ولا يحتوي على أي تحليلات أو إعلانات أو تتبع.
- تُحفظ اللغة التي تختارها في التخزين المحلي لمتصفحك ولا تُرسل إلى أي مكان.
- الموقع مستضاف على Cloudflare Workers وD1. تعالج Cloudflare بيانات الطلبات مثل عنوان IP ووكيل المستخدم في متصفحك لتقديم الموقع وحمايته (بما في ذلك التحقق عبر Turnstile في `/sponsor`)، كما هو موضح في [سياسة خصوصية Cloudflare](https://www.cloudflare.com/privacypolicy/).
- إذا قمت بالرعاية عبر Stripe في `/sponsor`، تتم معالجة بيانات الدفع بواسطة [Stripe](https://stripe.com/privacy). يحتفظ lollipopkit فقط بمبلغ الرعاية والعملة والطابع الزمني والاسم الظاهر الاختياري الذي تدخله طوعاً (أو `Anonymous` إذا تُرك فارغاً) والتعليق الاختياري لعرضها في قائمة الرعاة العامة.

## بيانات مستخدمي Google

تصل تطبيقات lollipopkit التالية إلى بيانات مستخدمي Google عبر واجهات Google البرمجية:

- يطلب **MFuse** (macOS) الإذن `https://www.googleapis.com/auth/drive` لتركيب Google Drive الخاص بك في Finder، ويقرأ اسم حسابك في Google وعنوان بريدك الإلكتروني لتسمية الاتصال. تُعالج كل هذه البيانات على جهاز Mac الخاص بك فقط ولا تُرسل أبدًا إلى lollipopkit أو إلى أي طرف ثالث، ولا ينشئ MFuse منها أي بيانات مجمّعة أو مجهولة الهوية. تستخدم الطلبات المرسلة إلى Google بروتوكول HTTPS، وتُخزَّن رموز OAuth في سلسلة مفاتيح macOS، وتبقى بيانات الملفات المخزنة مؤقتًا في حاوية App Group المحلية الخاصة بـ MFuse إلى أن تحذف الاتصال. يؤدي حذف ملف في المجلد المركّب إلى حذفه نهائيًا من Google Drive. التفاصيل: [سياسة خصوصية MFuse](https://mfuse.lollipopkit.com/privacy.html).

بالنسبة لكل تطبيق مدرج أعلاه، فإن lollipopkit:

- تستخدم بيانات مستخدمي Google فقط لتقديم الميزات التي يطلبها المستخدم في ذلك التطبيق؛
- لا تنقل بيانات مستخدمي Google إلى lollipopkit أو إلى أي طرف ثالث؛
- لا تستخدم بيانات مستخدمي Google للإعلانات ولا تبيعها؛
- لا تسمح لأي شخص بقراءة بيانات مستخدمي Google؛
- لا تستخدم بيانات مستخدمي Google لتطوير أو تحسين أو تدريب نماذج ذكاء اصطناعي أو تعلم آلي عامة أو غير مخصصة.

يلتزم استخدام هذه التطبيقات للمعلومات المستلمة من واجهات Google البرمجية ونقلها بـ [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)، بما في ذلك متطلبات الاستخدام المحدود (Limited Use). لا يصل أي تطبيق آخر من تطبيقات lollipopkit إلى بيانات مستخدمي Google؛ وأي تطبيق يفعل ذلك مستقبلًا سيُدرج هنا قبل أن يطلب الوصول.

يمكنك إلغاء وصول أي تطبيق إلى حسابك في Google في أي وقت من [myaccount.google.com/connections](https://myaccount.google.com/connections).

<h2 id="app-privacy-policies">سياسات خصوصية التطبيقات</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## التغييرات

تُنشر التغييرات على هذه السياسة في هذه الصفحة مع تاريخ سريان محدّث.

## التواصل

يُدار موقع `lollipopkit.com` بواسطة **LOLLIPOPKIT LLC**. لاستفسارات الخصوصية أو لطلب تعديل أو حذف اسمك الظاهر أو تعليقك في `/sponsor` (أو أي طلب آخر متعلق ببياناتك)، راسل [support@lollipopkit.com](mailto:support@lollipopkit.com) أو افتح issue في مستودع التطبيق المعني عبر [github.com/lollipopkit](https://github.com/lollipopkit).
