# ✅ قائمة التحقق من النشر على GitHub Pages

## 🔍 التحقق من المشاكل الشائعة

### 1. تحقق من الملفات المرفوعة

تأكد من أن جميع الملفات موجودة في المستودع:
```
✅ index.html
✅ form.html
✅ dashboard.html
✅ output.html
✅ css/styles.css
✅ js/app.js
✅ js/dashboard.js
✅ js/document-generator.js
✅ js/form.js
✅ js/session-manager.js
✅ js/users-data.js
✅ js/violations-data.js
✅ templates/arrest-report.html
✅ templates/claim-list.html
✅ templates/notice-letter.html
✅ templates/regulatory-document.html
✅ .nojekyll
```

### 2. تحقق من المسارات

جميع المسارات يجب أن تكون **نسبية** (relative paths):

✅ صحيح:
- `css/styles.css`
- `js/app.js`
- `templates/arrest-report.html`

❌ خطأ:
- `/css/styles.css` (مسار مطلق)
- `../css/styles.css` (من مجلد فرعي)

### 3. تحقق من Console

افتح المتصفح واضغط F12 → Console:
- إذا ظهرت أخطاء JavaScript، راجع المسارات
- إذا ظهرت أخطاء 404، الملفات غير موجودة

### 4. تحقق من Network Tab

افتح F12 → Network:
- تحقق من أن جميع الملفات تُحمّل بنجاح (Status 200)
- إذا ظهر 404، الملف غير موجود في المستودع

## 🛠️ حل المشاكل

### المشكلة: الصفحة بيضاء تماماً

**الحل:**
1. تحقق من Console (F12)
2. تأكد من أن `index.html` موجود في الجذر
3. تأكد من أن جميع ملفات JS موجودة
4. امسح Cache المتصفح (Ctrl+Shift+Delete)

### المشكلة: التصميم لا يظهر

**الحل:**
1. تحقق من أن `css/styles.css` موجود
2. تحقق من أن Bootstrap يُحمّل من CDN
3. افتح Network tab وتحقق من تحميل CSS

### المشكلة: JavaScript لا يعمل

**الحل:**
1. تحقق من Console للأخطاء
2. تأكد من أن جميع ملفات JS موجودة
3. تحقق من المسارات في HTML

### المشكلة: المستندات لا تفتح

**الحل:**
1. تأكد من أن مجلد `templates/` موجود
2. تحقق من المسارات في `document-generator.js`
3. تأكد من أن sessionStorage يعمل (قد لا يعمل في بعض المتصفحات)

## 📝 خطوات النشر الصحيحة

1. **ارفع جميع الملفات** إلى المستودع
2. **تأكد من وجود `.nojekyll`** في الجذر
3. **فعّل GitHub Pages** من Settings
4. **انتظر 1-2 دقيقة** للنشر
5. **افتح الموقع** وتحقق من Console

## 🔗 روابط مفيدة

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Troubleshooting GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-github-pages)

---

**آخر تحديث:** 2025-12-11

