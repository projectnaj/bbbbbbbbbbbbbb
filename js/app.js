// Main Application JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من تسجيل الدخول
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        // صفحة تسجيل الدخول
        initLoginPage();
    } else {
        // صفحات أخرى - التحقق من الجلسة
        if (!sessionManager.isLoggedIn()) {
            window.location.href = 'index.html';
            return;
        }
        
        // إضافة معلومات المستخدم في الـ navbar
        updateNavbar();
    }
});

// تهيئة صفحة تسجيل الدخول
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const userSelect = document.getElementById('userSelect');
    const errorDiv = document.getElementById('loginError');
    const errorMessage = document.getElementById('errorMessage');

    // تحميل قائمة المستخدمين
    if (userSelect && typeof usersData !== 'undefined') {
        const users = usersData.getAllUsers();
        users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.username;
            option.textContent = `${user.name} (${user.role === 'administrator' ? 'مدير' : user.role === 'supervisor' ? 'مشرف' : 'موظف'})`;
            option.dataset.role = user.role;
            userSelect.appendChild(option);
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = userSelect ? userSelect.value.trim() : '';
            const password = document.getElementById('securityCode').value.trim();
            
            if (!username) {
                showError('الرجاء اختيار المستخدم');
                return;
            }
            
            if (!password) {
                showError('الرجاء إدخال كلمة المرور');
                return;
            }

            const result = sessionManager.login(username, password);
            
            if (result.success) {
                // تسجيل الدخول ناجح
                const user = result.user || result;
                const role = user.role || result.role;
                
                // التوجيه حسب الصلاحيات
                if (role === 'administrator' || (user.permissions && user.permissions.canViewDashboard)) {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'form.html';
                }
            } else {
                showError(result.message);
            }
        });

        // تحديث حقل كلمة المرور عند تغيير المستخدم
        if (userSelect) {
            userSelect.addEventListener('change', function() {
                const selectedOption = this.options[this.selectedIndex];
                if (selectedOption && selectedOption.dataset.role) {
                    // يمكن إضافة منطق إضافي هنا
                }
            });
        }
    }
}

// عرض رسالة خطأ
function showError(message) {
    const errorDiv = document.getElementById('loginError');
    const errorMessage = document.getElementById('errorMessage');
    
    if (errorDiv && errorMessage) {
        errorMessage.textContent = message;
        errorDiv.classList.remove('d-none');
        
        // إخفاء الرسالة بعد 5 ثوان
        setTimeout(() => {
            errorDiv.classList.add('d-none');
        }, 5000);
    }
}

// تحديث شريط التنقل
function updateNavbar() {
    const userInfo = document.getElementById('userInfo');
    const userRole = sessionManager.getUserRole();
    const userName = sessionManager.getUserName();
    const permissions = sessionManager.getUserPermissions();
    
    if (userInfo) {
        let roleText = 'موظف';
        if (userRole === 'administrator') {
            roleText = 'مدير';
        } else if (userRole === 'supervisor') {
            roleText = 'مشرف';
        }
        userInfo.textContent = `${userName || 'المستخدم'} - ${roleText}`;
    }

    // إضافة رابط لوحة التحكم حسب الصلاحيات
    if (permissions && permissions.canViewDashboard) {
        const dashboardLink = document.getElementById('dashboardLink');
        if (dashboardLink) {
            dashboardLink.style.display = 'block';
        }
    }
}

// تسجيل الخروج
function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟ سيتم حذف جميع البيانات المؤقتة.')) {
        sessionManager.logout();
    }
}

// تحويل التاريخ من ميلادي إلى هجري (دالة بسيطة - يمكن تحسينها)
function toHijri(date) {
    // هذه دالة بسيطة - في التطبيق الحقيقي يجب استخدام مكتبة متخصصة
    const hijriMonths = [
        'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الثانية',
        'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
    ];
    
    // حساب تقريبي (يجب استبداله بمكتبة دقيقة)
    const hijriYear = 1445; // مثال
    const hijriMonth = hijriMonths[date.getMonth()];
    const hijriDay = date.getDate();
    
    return `${hijriDay} ${hijriMonth} ${hijriYear} هـ`;
}

// تنسيق التاريخ
function formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// التحقق من صحة البيانات
function validateForm(formData) {
    const errors = [];

    if (!formData.inspectorName) {
        errors.push('اسم المفتش مطلوب');
    }

    if (!formData.inspectorRank) {
        errors.push('رتبة المفتش مطلوبة');
    }

    if (!formData.visitDate) {
        errors.push('تاريخ الزيارة مطلوب');
    }

    if (!formData.establishmentName) {
        errors.push('اسم المنشأة مطلوب');
    }

    if (!formData.ownerName) {
        errors.push('اسم صاحب المنشأة مطلوب');
    }

    if (!formData.ownerId) {
        errors.push('هوية صاحب المنشأة مطلوبة');
    }

    if (formData.violations.length === 0) {
        errors.push('يجب إضافة مخالفة واحدة على الأقل');
    }

    return errors;
}

// عرض رسالة نجاح
function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.innerHTML = `
        <i class="bi bi-check-circle"></i> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.main-container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// عرض رسالة خطأ
function showErrorAlert(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show';
    alertDiv.innerHTML = `
        <i class="bi bi-exclamation-triangle"></i> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.main-container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}
