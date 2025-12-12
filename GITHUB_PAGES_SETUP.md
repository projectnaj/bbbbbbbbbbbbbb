# 🚀 إعداد GitHub Pages

## خطوات رفع المشروع على GitHub Pages

### 1. إنشاء مستودع GitHub

1. اذهب إلى [GitHub](https://github.com)
2. اضغط على "New repository"
3. اسم المستودع: `Foundation_project` (أو أي اسم تريده)
4. اختر Public
5. اضغط "Create repository"

### 2. رفع الملفات

#### الطريقة الأولى: استخدام GitHub Desktop
1. قم بتحميل [GitHub Desktop](https://desktop.github.com/)
2. افتح GitHub Desktop
3. File → Add Local Repository
4. اختر مجلد `project_____`
5. Commit & Push

#### الطريقة الثانية: استخدام Git Command Line
```bash
cd project_____
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Foundation_project.git
git push -u origin main
```

### 3. تفعيل GitHub Pages

1. اذهب إلى المستودع على GitHub
2. Settings → Pages
3. Source: اختر "Deploy from a branch"
4. Branch: اختر `main` و `/ (root)`
5. Save

### 4. الانتظار

- انتظر 1-2 دقيقة حتى يتم نشر الموقع
- الرابط سيكون: `https://YOUR_USERNAME.github.io/Foundation_project/`

## ⚠️ ملاحظات مهمة

### 1. هيكل الملفات
تأكد من أن الملفات في الهيكل التالي:
```
Foundation_project/
├── index.html
├── form.html
├── dashboard.html
├── output.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── dashboard.js
│   ├── document-generator.js
│   ├── form.js
│   ├── session-manager.js
│   ├── users-data.js
│   └── violations-data.js
└── templates/
    ├── arrest-report.html
    ├── claim-list.html
    ├── notice-letter.html
    └── regulatory-document.html
```

### 2. ملف .nojekyll
تم إنشاء ملف `.nojekyll` في المجلد الرئيسي - هذا مهم لتعطيل معالجة Jekyll

### 3. المسارات
جميع المسارات في الملفات نسبية وتعمل بشكل صحيح:
- `css/styles.css` ✅
- `js/app.js` ✅
- `templates/arrest-report.html` ✅

### 4. المشاكل الشائعة وحلولها

#### المشكلة: الصفحة بيضاء
**الحل:**
- افتح Console في المتصفح (F12)
- تحقق من وجود أخطاء JavaScript
- تأكد من أن جميع الملفات موجودة في المستودع

#### المشكلة: الملفات لا تُحمّل
**الحل:**
- تأكد من أن المسارات صحيحة
- تحقق من أن الملفات موجودة في المستودع
- انتظر بضع دقائق بعد الرفع

#### المشكلة: التصميم لا يظهر
**الحل:**
- تأكد من أن ملف `css/styles.css` موجود
- تحقق من أن Bootstrap يتم تحميله من CDN

## 🔍 التحقق من النشر

1. افتح الرابط: `https://YOUR_USERNAME.github.io/Foundation_project/`
2. يجب أن تظهر صفحة تسجيل الدخول
3. افتح Console (F12) للتحقق من عدم وجود أخطاء

## 📝 نصائح إضافية

- استخدم أسماء ملفات بالإنجليزية فقط
- لا تستخدم مسافات في أسماء الملفات
- تأكد من أن `index.html` في المجلد الرئيسي
- انتظر 1-2 دقيقة بعد كل تحديث

---

**آخر تحديث:** 2025-12-11

