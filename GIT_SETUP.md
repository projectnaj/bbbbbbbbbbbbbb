# 🚀 دليل رفع المشروع إلى GitHub

## الطريقة الأولى: استخدام GitHub Desktop (الأسهل)

### 1. تحميل GitHub Desktop
- اذهب إلى: https://desktop.github.com/
- حمّل وثبّت GitHub Desktop

### 2. تسجيل الدخول
- افتح GitHub Desktop
- سجّل الدخول بحساب GitHub الخاص بك

### 3. إنشاء مستودع جديد
1. اضغط على **File** → **New Repository**
2. املأ البيانات:
   - **Name:** `Foundation_project`
   - **Description:** نظام إدارة مخالفات السلامة
   - **Local Path:** اختر المجلد الذي يحتوي على `project_____`
   - **Initialize this repository with a README:** ❌ اتركه غير مفعّل
   - **Git Ignore:** None
   - **License:** None
3. اضغط **Create Repository**

### 4. رفع الملفات
1. في GitHub Desktop، ستجد جميع الملفات في قائمة **Changes**
2. اكتب رسالة Commit: `Initial commit - نظام إدارة مخالفات السلامة`
3. اضغط **Commit to main**
4. اضغط **Publish repository** (أو **Push origin** إذا كان المستودع موجود)

### 5. تفعيل GitHub Pages
1. اذهب إلى المستودع على GitHub.com
2. اضغط على **Settings**
3. اضغط على **Pages** من القائمة الجانبية
4. في **Source**:
   - اختر **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
5. اضغط **Save**

### 6. الانتظار
- انتظر 1-2 دقيقة حتى يتم نشر الموقع
- الرابط سيكون: `https://YOUR_USERNAME.github.io/Foundation_project/`

---

## الطريقة الثانية: استخدام Git Command Line

### 1. تثبيت Git
- اذهب إلى: https://git-scm.com/downloads
- حمّل وثبّت Git

### 2. فتح Terminal/Command Prompt
- Windows: اضغط `Win + R` واكتب `cmd`
- Mac/Linux: افتح Terminal

### 3. الانتقال إلى مجلد المشروع
```bash
cd "F:\اعمال الترم الثاني 2025\مشاريع حاسب\متطلبات مشروع مؤسسة\project_____"
```

### 4. تهيئة Git
```bash
git init
```

### 5. إضافة جميع الملفات
```bash
git add .
```

### 6. عمل Commit
```bash
git commit -m "Initial commit - نظام إدارة مخالفات السلامة"
```

### 7. إنشاء مستودع على GitHub
1. اذهب إلى: https://github.com/new
2. اسم المستودع: `Foundation_project`
3. اختر **Public**
4. **لا** تضع علامة على "Initialize with README"
5. اضغط **Create repository**

### 8. ربط المستودع المحلي بالبعيد
```bash
git remote add origin https://github.com/YOUR_USERNAME/Foundation_project.git
```

**ملاحظة:** استبدل `YOUR_USERNAME` باسم المستخدم الخاص بك

### 9. رفع الملفات
```bash
git branch -M main
git push -u origin main
```

### 10. تفعيل GitHub Pages
- اتبع الخطوات من "الطريقة الأولى - الخطوة 5"

---

## الطريقة الثالثة: رفع مباشر عبر GitHub.com

### 1. إنشاء مستودع جديد
1. اذهب إلى: https://github.com/new
2. اسم المستودع: `Foundation_project`
3. اختر **Public**
4. اضغط **Create repository**

### 2. رفع الملفات
1. بعد إنشاء المستودع، اضغط على **uploading an existing file**
2. اسحب جميع الملفات من مجلد `project_____` إلى المتصفح
3. اكتب رسالة Commit: `Initial commit`
4. اضغط **Commit changes**

### 3. تفعيل GitHub Pages
- اتبع الخطوات من "الطريقة الأولى - الخطوة 5"

---

## ✅ التحقق من النشر

### 1. افتح الرابط
```
https://YOUR_USERNAME.github.io/Foundation_project/
```

### 2. تحقق من Console
- اضغط `F12` لفتح Developer Tools
- اذهب إلى تبويب **Console**
- تحقق من عدم وجود أخطاء

### 3. تحقق من Network
- في Developer Tools، اذهب إلى تبويب **Network**
- أعد تحميل الصفحة (F5)
- تحقق من أن جميع الملفات تُحمّل بنجاح (Status 200)

---

## 🔧 حل المشاكل الشائعة

### المشكلة: "Repository not found"
**الحل:**
- تأكد من اسم المستودع صحيح
- تأكد من أن المستودع Public
- تحقق من اسم المستخدم

### المشكلة: "Permission denied"
**الحل:**
- تأكد من تسجيل الدخول في Git
- استخدم Personal Access Token بدلاً من كلمة المرور

### المشكلة: الموقع لا يظهر
**الحل:**
- تأكد من تفعيل GitHub Pages
- انتظر 1-2 دقيقة
- تحقق من أن `index.html` موجود في الجذر
- تأكد من وجود ملف `.nojekyll`

---

## 📝 ملاحظات مهمة

1. **اسم المستودع:** يجب أن يكون `Foundation_project` (بدون مسافات)
2. **المجلد الرئيسي:** يجب أن يحتوي على `index.html`
3. **ملف .nojekyll:** مهم جداً - تأكد من وجوده
4. **المسارات:** جميع المسارات نسبية وتعمل بشكل صحيح

---

## 🎯 الخطوات السريعة (ملخص)

1. ✅ إنشاء مستودع على GitHub
2. ✅ رفع جميع الملفات
3. ✅ تفعيل GitHub Pages من Settings
4. ✅ الانتظار 1-2 دقيقة
5. ✅ فتح الرابط والتحقق

---

**آخر تحديث:** 2025-12-11

