@echo off
chcp 65001 >nul
title رفع المشروع إلى GitHub
color 0A

echo.
echo ╔════════════════════════════════════════╗
echo ║   رفع المشروع إلى GitHub              ║
echo ║   projectnaj/Foundation_project       ║
echo ╚════════════════════════════════════════╝
echo.

cd /d "%~dp0"

echo [✓] المجلد الحالي: %CD%
echo.

if not exist "index.html" (
    echo [✗] خطأ: ملف index.html غير موجود!
    echo [✗] تأكد من أنك في المجلد الصحيح
    pause
    exit /b 1
)

echo [1/7] تهيئة Git...
call git init >nul 2>&1
if errorlevel 1 (
    echo [✗] خطأ: Git غير مثبت!
    echo [✗] حمّل Git من: https://git-scm.com/downloads
    pause
    exit /b 1
)
echo [✓] تم تهيئة Git

echo [2/7] إضافة جميع الملفات...
call git add . >nul 2>&1
echo [✓] تم إضافة الملفات

echo [3/7] عمل Commit...
call git commit -m "Initial commit - نظام إدارة مخالفات السلامة" >nul 2>&1
if errorlevel 1 (
    echo [⚠] تحذير: قد تكون الملفات مرفوعة مسبقاً
)
echo [✓] تم عمل Commit

echo [4/7] تعيين Branch الرئيسي...
call git branch -M main >nul 2>&1
echo [✓] تم تعيين Branch

echo [5/7] ربط المستودع البعيد...
call git remote remove origin >nul 2>&1
call git remote add origin https://github.com/projectnaj/Foundation_project.git >nul 2>&1
echo [✓] تم ربط المستودع

echo.
echo ════════════════════════════════════════
echo   سيُطلب منك إدخال بيانات الدخول:
echo ════════════════════════════════════════
echo   اسم المستخدم: projectnaj
echo   كلمة المرور: mona2022project@123
echo ════════════════════════════════════════
echo.

echo [6/7] رفع الملفات إلى GitHub...
call git push -u origin main
if errorlevel 1 (
    echo.
    echo [✗] فشل الرفع!
    echo [ℹ] تحقق من:
    echo     - إنشاء المستودع على GitHub أولاً
    echo     - صحة اسم المستخدم وكلمة المرور
    echo     - الاتصال بالإنترنت
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════╗
echo ║   ✓ تم الرفع بنجاح!                   ║
echo ╚════════════════════════════════════════╝
echo.
echo 📋 الخطوات التالية:
echo.
echo 1. فعّل GitHub Pages:
echo    https://github.com/projectnaj/Foundation_project/settings/pages
echo.
echo 2. اختر: Source = main / (root)
echo.
echo 3. اضغط Save
echo.
echo 4. انتظر 1-2 دقيقة
echo.
echo 5. افتح الرابط:
echo    https://projectnaj.github.io/Foundation_project/
echo.
echo ════════════════════════════════════════
pause

