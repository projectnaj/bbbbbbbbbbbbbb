# 🔧 حل مشكلة رفع المجلدات على GitHub

## ⚠️ المشكلة
عند رفع الملفات مباشرة من المتصفح، GitHub **لا يرفع المجلدات** تلقائياً.

## ✅ الحلول

### الحل 1: استخدام Git Command Line (الأفضل)

#### الخطوة 1: تثبيت Git
- اذهب إلى: https://git-scm.com/downloads
- حمّل وثبّت Git

#### الخطوة 2: فتح Command Prompt
- اضغط `Win + R`
- اكتب `cmd` واضغط Enter

#### الخطوة 3: الانتقال إلى مجلد المشروع
```bash
cd "F:\اعمال الترم الثاني 2025\مشاريع حاسب\متطلبات مشروع مؤسسة\project_____"
```

#### الخطوة 4: تهيئة Git
```bash
git init
```

#### الخطوة 5: إضافة جميع الملفات (بما فيها المجلدات)
```bash
git add .
```

#### الخطوة 6: عمل Commit
```bash
git commit -m "Initial commit - نظام إدارة مخالفات السلامة"
```

#### الخطوة 7: إنشاء المستودع على GitHub
1. اذهب إلى: https://github.com/new
2. اسم المستودع: `Foundation_project`
3. **لا** تضع علامة على "Initialize with README"
4. اضغط **Create repository**

#### الخطوة 8: ربط المستودع
```bash
git remote add origin https://github.com/YOUR_USERNAME/Foundation_project.git
```
(استبدل YOUR_USERNAME باسم المستخدم)

#### الخطوة 9: رفع الملفات
```bash
git branch -M main
git push -u origin main
```

---

### الحل 2: استخدام GitHub Desktop (سهل جداً)

#### الخطوة 1: تحميل GitHub Desktop
- اذهب إلى: https://desktop.github.com/
- حمّل وثبّت GitHub Desktop

#### الخطوة 2: تسجيل الدخول
- افتح GitHub Desktop
- سجّل الدخول بحساب GitHub

#### الخطوة 3: إضافة المستودع المحلي
1. **File** → **Add Local Repository**
2. اضغط **Choose...**
3. اختر مجلد `project_____`
4. اضغط **Add repository**

#### الخطوة 4: رفع الملفات
1. ستجد جميع الملفات والمجلدات في قائمة **Changes**
2. اكتب رسالة: `Initial commit`
3. اضغط **Commit to main**
4. اضغط **Publish repository** (أو **Push origin**)

---

### الحل 3: رفع المجلدات يدوياً (إذا لم تستطع استخدام Git)

#### رفع مجلد CSS:
1. في المستودع، اضغط على **Add file** → **Create new file**
2. اكتب: `css/styles.css`
3. انسخ محتوى الملف من `project_____/css/styles.css`
4. الصق في المحرر
5. اضغط **Commit new file**

#### رفع مجلد JS:
1. **Add file** → **Create new file**
2. اكتب: `js/app.js`
3. انسخ المحتوى والصق
4. كرر لكل ملف في مجلد `js/`

#### رفع مجلد Templates:
1. **Add file** → **Create new file**
2. اكتب: `templates/arrest-report.html`
3. انسخ المحتوى والصق
4. كرر لكل ملف في مجلد `templates/`

**ملاحظة:** هذه الطريقة طويلة جداً! استخدم Git بدلاً منها.

---

## 🎯 الطريقة الموصى بها

**استخدم Git Command Line** - أسرع وأسهل:

```bash
cd "F:\اعمال الترم الثاني 2025\مشاريع حاسب\متطلبات مشروع مؤسسة\project_____"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Foundation_project.git
git push -u origin main
```

---

## ✅ التحقق من النجاح

بعد الرفع، تحقق من:
1. المستودع يحتوي على مجلد `css/`
2. المستودع يحتوي على مجلد `js/`
3. المستودع يحتوي على مجلد `templates/`
4. جميع الملفات موجودة داخل المجلدات

---

## 🆘 إذا لم يعمل

1. تأكد من تثبيت Git بشكل صحيح
2. تحقق من تسجيل الدخول في Git:
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```
3. إذا ظهرت رسالة "Permission denied":
   - استخدم Personal Access Token بدلاً من كلمة المرور
   - أو استخدم GitHub Desktop

---

**الطريقة الأسهل: استخدم GitHub Desktop! 🚀**

