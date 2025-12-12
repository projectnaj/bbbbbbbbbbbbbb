# 📁 كيفية إنشاء المجلدات في GitHub وإضافة الملفات

## 🎯 الطريقة: إنشاء ملف داخل مجلد جديد

في GitHub، **لا يمكن إنشاء مجلد فارغ**. يجب إنشاء ملف داخل المجلد.

---

## 📂 إنشاء مجلد `css` وإضافة `styles.css`

### الخطوة 1: إنشاء الملف
1. في المستودع، اضغط على **Add file** → **Create new file**
2. في شريط العنوان، اكتب: `css/styles.css`
   - **مهم:** اكتب `css/` أولاً ثم اسم الملف
   - GitHub سينشئ المجلد تلقائياً

### الخطوة 2: إضافة المحتوى
1. افتح ملف `project_____/css/styles.css` من جهازك
2. انسخ **جميع** المحتوى (Ctrl+A ثم Ctrl+C)
3. الصق في محرر GitHub (Ctrl+V)

### الخطوة 3: حفظ
1. اكتب رسالة: `Add css/styles.css`
2. اضغط **Commit new file**

---

## 📂 إنشاء مجلد `js` وإضافة الملفات

### ملف `app.js`:
1. **Add file** → **Create new file**
2. اكتب: `js/app.js`
3. انسخ محتوى `project_____/js/app.js`
4. الصق في المحرر
5. **Commit new file**

### ملف `dashboard.js`:
1. **Add file** → **Create new file**
2. اكتب: `js/dashboard.js`
3. انسخ محتوى `project_____/js/dashboard.js`
4. الصق في المحرر
5. **Commit new file**

### كرر لكل ملف في `js/`:
- `js/document-generator.js`
- `js/form.js`
- `js/session-manager.js`
- `js/users-data.js`
- `js/violations-data.js`

---

## 📂 إنشاء مجلد `templates` وإضافة الملفات

### ملف `arrest-report.html`:
1. **Add file** → **Create new file**
2. اكتب: `templates/arrest-report.html`
3. انسخ محتوى `project_____/templates/arrest-report.html`
4. الصق في المحرر
5. **Commit new file**

### كرر لكل ملف في `templates/`:
- `templates/claim-list.html`
- `templates/notice-letter.html`
- `templates/regulatory-document.html`

---

## 📋 قائمة الملفات المطلوبة (بالترتيب)

### الملفات الرئيسية (في الجذر):
1. `index.html`
2. `form.html`
3. `dashboard.html`
4. `output.html`
5. `.nojekyll`
6. `.gitignore`

### مجلد `css/`:
7. `css/styles.css`

### مجلد `js/`:
8. `js/app.js`
9. `js/dashboard.js`
10. `js/document-generator.js`
11. `js/form.js`
12. `js/session-manager.js`
13. `js/users-data.js`
14. `js/violations-data.js`

### مجلد `templates/`:
15. `templates/arrest-report.html`
16. `templates/claim-list.html`
17. `templates/notice-letter.html`
18. `templates/regulatory-document.html`

---

## 💡 نصيحة مهمة

**بدلاً من ذلك، استخدم Git Command Line** - أسرع بكثير:

```bash
cd "F:\اعمال الترم الثاني 2025\مشاريع حاسب\متطلبات مشروع مؤسسة\project_____"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Foundation_project.git
git push -u origin main
```

هذا سيرفع **جميع** الملفات والمجلدات دفعة واحدة! 🚀

---

## ⚠️ ملاحظات

1. **اسم المجلد:** عند كتابة `css/styles.css`، GitHub ينشئ مجلد `css` تلقائياً
2. **الترتيب:** لا يهم الترتيب، لكن من الأفضل البدء بالجذر ثم المجلدات
3. **الملفات المخفية:** لرفع `.nojekyll`، اكتب `.nojekyll` في العنوان (مع النقطة)

---

## ✅ بعد الانتهاء

1. تحقق من وجود جميع المجلدات في المستودع
2. تحقق من وجود جميع الملفات داخل المجلدات
3. فعّل GitHub Pages من Settings → Pages

---

**الطريقة الأسهل: استخدم Git! ⚡**

