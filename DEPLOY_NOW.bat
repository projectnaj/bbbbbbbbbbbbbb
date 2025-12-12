@echo off
chcp 65001 >nul
echo ========================================
echo   رفع المشروع إلى GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo [1/6] تهيئة Git...
git init

echo [2/6] إضافة جميع الملفات...
git add .

echo [3/6] عمل Commit...
git commit -m "Initial commit - نظام إدارة مخالفات السلامة"

echo [4/6] تعيين Branch الرئيسي...
git branch -M main

echo [5/6] ربط المستودع البعيد...
git remote add origin https://github.com/projectnaj/Foundation_project.git

echo [6/6] رفع الملفات إلى GitHub...
echo.
echo سيُطلب منك إدخال بيانات الدخول:
echo اسم المستخدم: projectnaj
echo كلمة المرور: mona2022project@123
echo.
git push -u origin main

echo.
echo ========================================
echo   تم! ✓
echo ========================================
echo.
echo الرابط: https://projectnaj.github.io/Foundation_project/
echo.
echo الآن فعّل GitHub Pages:
echo 1. اذهب إلى: https://github.com/projectnaj/Foundation_project/settings/pages
echo 2. Source: main / (root)
echo 3. Save
echo.
pause

