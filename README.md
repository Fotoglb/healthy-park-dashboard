# Healthy Park Dashboard

مشروع Frontend جاهز للتطوير باستخدام Vue 3 وVite وJavaScript وPinia وTailwind CSS وAxios وVue Router.

## التشغيل

```bash
npm install
npm run dev
```

لإنشاء نسخة الإنتاج والتحقق منها:

```bash
npm run build
npm run lint
```

انسخ إعدادات البيئة من `.env.example` إلى `.env` وعدّل `VITE_API_BASE_URL` عند الحاجة.

## الهيكل

`src/assets` للتنسيقات والموارد، `components` للمكونات القابلة لإعادة الاستخدام، `views` للصفحات، `layouts` للتخطيطات، `stores` لحالات Pinia، `services` للتكاملات مثل Axios، و`router` للمسارات.

المسار المختصر `@` يشير إلى مجلد `src`.
