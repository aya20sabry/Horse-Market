# سوق الخيل — منصة بيع وشراء الخيل (React + Vite + Tailwind)

مشروع متعدد الصفحات (Multi-page) بـ React Router، جاهز للتعديل والتوسعة، يدعم الوضع الداكن/الفاتح وواجهة عربية (RTL) بالكامل.

## المتطلبات

- Node.js نسخة 18 أو أحدث
- npm

## طريقة التشغيل محليًا

```bash
cd horse-market-project
npm install
npm run dev
```
هيفتح المشروع على `http://localhost:5173`

## البناء للنشر

```bash
npm run build
```
الملفات النهائية في مجلد `dist/`، ارفعها على Vercel أو Netlify أو أي استضافة.

## هيكل المشروع (وده أهم جزء عشان تقدر تعدّل بسهولة)

```
src/
├── main.jsx                  نقطة دخول React
├── App.jsx                   إعداد المسارات (Routes) فقط
├── index.css                 استيراد Tailwind
│
├── context/
│   └── ThemeContext.jsx      إدارة الوضع الداكن/الفاتح لكل الصفحات
│
├── data/
│   └── content.js            كل النصوص والبيانات والصور في مكان واحد
│                              (عدّل هنا لو عايز تغيّر أي نص أو صورة بدون
│                               ما تدوّر عليه جوه الصفحات)
│
├── components/                عناصر مشتركة تظهر في كل الصفحات
│   ├── Layout.jsx             الإطار العام (Navbar + المحتوى + Footer)
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HorsemarkIcon.jsx
│   ├── HorseshoeDivider.jsx
│   └── SectionEyebrow.jsx
│
└── pages/                     كل صفحة في ملفها الخاص، تقدر تعدّل وحدة
    ├── Home.jsx                →  /            الرئيسية
    ├── About.jsx                →  /about       من نحن
    ├── Services.jsx             →  /services    خدماتنا + آراء العملاء
    ├── Blog.jsx                 →  /blog        المدونة + تنزيل التطبيق
    └── Contact.jsx              →  /contact     تواصل معنا
```

## إزاي تعدّل / تضيف صفحة جديدة

1. أنشئ ملف جديد في `src/pages/` مثلاً `FAQ.jsx`.
2. اكتب المكوّن بنفس أسلوب الصفحات الموجودة (استخدم `useTheme()` عشان الألوان تتماشى مع الوضع الداكن/الفاتح).
3. سجّل المسار في `src/App.jsx`:
   ```jsx
   import FAQ from "./pages/FAQ";
   // ...
   <Route path="/faq" element={<FAQ />} />
   ```
4. أضف رابط ليها في `src/data/content.js` داخل `NAV_LINKS` لو عايزها تظهر في القائمة.

## ملاحظات

- الصور حاليًا روابط من Unsplash (مجانية)، بدّلها من `src/data/content.js` (كائن `IMG`) بصور مشروعك الحقيقية.
- `tailwind.config.js` فيه `darkMode: "class"` جاهز، لو حبيت تستخدم `dark:` variant الرسمي بدل نظام الـ Context الحالي.
