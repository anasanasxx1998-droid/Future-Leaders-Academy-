# Future-Leaders-Academy-
Professional bilingual corporate website for Future Leaders Academy for Training, Qualification and Consulting, showcasing training programs, consultancy services, institutional partnerships, and integrated digital services.

## أكاديمية فيوتشر ليدرز في عدن

واجهة عرض بالعربية والإنجليزية، طوّرتها Aden Web Design كنموذج للمراجعة. يبدأ المسار العربي عند `/` والإنجليزي عند `/en/`. قائمة البرامج والخدمات وبقية الصفحات محفوظة في بيانات محلية.

![الرئيسية بالعربية](docs/home.webp)

[معاينة شاشة الهاتف](docs/mobile.webp)

### التشغيل

استخدم Node.js 22 أو 24 و npm.

```sh
npm ci
npm run dev
```

لإخراج ملفات جاهزة للاستضافة على جذر نطاق، شغّل الأوامر التالية وافتح http://localhost:3000

```sh
npm run build
npm start
```

مجلد `out/` ناتج البناء ويحتوي على ملفات HTML مستقلة. عند النشر استخدم المجلد كاملًا بما فيه `_next`. يجب أن تقرأ الاستضافة ملف `index.html` داخل كل مجلد. أعد البناء بعد تعديل الصور أو البيانات. لا توجد قاعدة بيانات أو خدمة تسلّم طلبات.

### المراجعة قبل الإطلاق

- تحدد `src/data/catalog.ts` البرامج والخدمات والمعدات والقاعات والأخبار والتخصصات. في `src/components/Pages.tsx` محتوى الصفحات وفي `src/components/Forms.tsx` حقول الطلبات.
- الإكسل والإنجليزية والمحاسبة مستندة إلى المواد المقدمة. بقية البرامج ومحتويات التدريب والمواصفات المقترحة والملفات التجريبية تحتاج إلى اعتماد. مؤشرات عام 2023 تخص مشروع المساعدات الغذائية مقابل التدريب حصراً.
- الصور مشاهد توضيحية مولّدة وليست توثيقًا للأكاديمية. استبدلها بصور مصرح بها عند توفرها وراجع رسم الشعار مع الأكاديمية. خريطة اليمن مبنية على Natural Earth عبر world-atlas. النقاط تقريبية على مستوى المحافظات.
- لا ترسل النماذج أي بيانات. يُحفظ رقم متابعة عشوائي في sessionStorage فقط. روابط الاتصال وواتساب تفتح تطبيق المستخدم ولا ترسل رسائل تلقائيًا.
- يُترك `NEXT_PUBLIC_THINKIFIC_URL` فارغًا إلى أن يتوفر رابط معتمد. يؤدي تعيينه وقت البناء إلى إظهار رابط خارجي فقط.

### الاختبارات

نفّذ `npm run check` لفحص الأنواع. بعد البناء، يفحص `npm test` الصفحات باللغتين في Chromium باستخدام Playwright من ملفات الإنتاج المحلية. اضبط `CHROMIUM` على مسار المتصفح إذا اختلف عن `/usr/bin/chromium`. لتشغيل اختبارات التفاعل وحدها استخدم `FAST=1 npm test`.

### النشر على Cloudflare Workers

اربط المستودع بالفرع `main` في إعدادات البناء الخاصة بالعامل `futureleadersacademy`. استخدم المجلد الجذر `/` وأمر البناء `npm run build` وأمر النشر `npx wrangler deploy`. يقرأ Wrangler ملف `wrangler.jsonc` ويخدم محتوى `out/` مباشرة. عند تعديل أمر البناء في لوحة Cloudflare، أعد تشغيل البناء على أحدث نسخة من الفرع.

### GitHub Pages

يتطلب نشر الموقع تحت اسم المستودع ضبط بادئة الروابط أثناء البناء فقط. لتحديث نسخة العرض نفّذ الأوامر التالية في بيئة Bash ثم انشر محتويات `out/` في جذر فرع `gh-pages` مع الملف الفارغ `.nojekyll`.

```sh
NEXT_PUBLIC_BASE_PATH=/Future-Leaders-Academy- npm run build
touch out/.nojekyll
NEXT_PUBLIC_BASE_PATH=/Future-Leaders-Academy- npm test
```

اترك المتغيّر فارغًا للاستضافة على جذر نطاق مستقل.

### Netlify

مشروع الاستضافة هو `future-leaders-aden`. اربط مستودع GitHub الحالي من إعدادات النشر المستمر في Netlify واختر `main` فرعًا للإنتاج. يحدد ملف `netlify.toml` أمر البناء ومجلد النشر. اترك مجلد الأساس فارغًا ولا تضبط `NEXT_PUBLIC_BASE_PATH` على Netlify. بعد تفعيل الربط ينشر Netlify مخرجات كل بناء ناجح للفرع على نفس الرابط.
