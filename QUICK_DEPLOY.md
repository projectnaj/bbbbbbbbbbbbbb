# ⚡ رفع سريع إلى GitHub

## 🎯 الخطوات السريعة (5 دقائق)

### 1️⃣ إنشاء المستودع
```
https://github.com/new
اسم المستودع: Foundation_project
Public ✅
Create repository
```

### 2️⃣ رفع الملفات

#### خيار أ: GitHub Desktop
```
1. File → Add Local Repository
2. اختر مجلد project_____
3. Commit: "Initial commit"
4. Publish repository
```

#### خيار ب: Command Line
```bash
cd project_____
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Foundation_project.git
git push -u origin main
```

#### خيار ج: رفع مباشر
```
1. اضغط "uploading an existing file"
2. اسحب جميع الملفات
3. Commit changes
```

### 3️⃣ تفعيل GitHub Pages
```
Settings → Pages → 
Source: main / (root) → Save
```

### 4️⃣ انتظر 1-2 دقيقة

### 5️⃣ افتح الرابط
```
https://YOUR_USERNAME.github.io/Foundation_project/
```

---

## ✅ قائمة التحقق

- [ ] جميع الملفات موجودة في المستودع
- [ ] ملف `.nojekyll` موجود
- [ ] `index.html` في الجذر
- [ ] GitHub Pages مفعّل
- [ ] انتظرت 1-2 دقيقة
- [ ] فتحت الرابط واختبرت الموقع

---

## 🆘 إذا لم يعمل

1. افتح Console (F12)
2. تحقق من الأخطاء
3. تأكد من وجود جميع الملفات
4. امسح Cache المتصفح

