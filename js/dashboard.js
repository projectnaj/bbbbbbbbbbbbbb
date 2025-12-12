// Dashboard Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من صلاحيات الوصول للوحة التحكم
    const permissions = sessionManager.getUserPermissions();
    if (!permissions || !permissions.canViewDashboard) {
        window.location.href = 'form.html';
        return;
    }

    initDashboard();
    loadReports();
    loadLogs();
    updateStatistics();
    startSessionTimer();
    
    // إضافة إدارة المستخدمين للمدير فقط
    if (permissions && permissions.canManageUsers) {
        initUserManagement();
    }
});

// تهيئة لوحة التحكم
function initDashboard() {
    // تحميل الإعدادات
    loadSettings();
}

// تحميل الخطابات
function loadReports() {
    const reports = sessionManager.getReports();
    const formData = sessionManager.getFormData();
    
    const tbody = document.getElementById('reportsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (formData) {
        // إضافة الخطاب الحالي
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>1</td>
            <td>${formData.establishmentName || 'غير محدد'}</td>
            <td>${formData.ownerName || 'غير محدد'}</td>
            <td>${formData.violations ? formData.violations.length : 0}</td>
            <td>${formData.visitDate || 'غير محدد'}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewReport(1)">
                    <i class="bi bi-eye"></i> عرض
                </button>
                <button class="btn btn-sm btn-warning" onclick="editReport(1)">
                    <i class="bi bi-pencil"></i> تعديل
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteReport(1)">
                    <i class="bi bi-trash"></i> حذف
                </button>
            </td>
        `;
        tbody.appendChild(row);
    } else {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">لا توجد خطابات في الجلسة الحالية</td></tr>';
    }
}

// تحميل السجلات
function loadLogs() {
    const logs = sessionManager.getLoginLogs();
    const tbody = document.getElementById('logsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (logs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">لا توجد سجلات</td></tr>';
        return;
    }

    logs.forEach((log, index) => {
        const row = document.createElement('tr');
        const date = new Date(log.timestamp);
        const timeString = date.toLocaleString('ar-SA');
        let roleText = 'موظف';
        if (log.role === 'administrator') roleText = 'مدير';
        else if (log.role === 'supervisor') roleText = 'مشرف';
        
        const actionText = log.action === 'login' ? 'دخول' : 'خروج';
        const actionClass = log.action === 'login' ? 'success' : 'danger';
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${log.username}</td>
            <td>${roleText}</td>
            <td><span class="badge bg-${actionClass}">${actionText}</span></td>
            <td>${timeString}</td>
        `;
        tbody.appendChild(row);
    });
}

// حفظ المستخدمين في التخزين
function saveUsersToStorage() {
    if (typeof usersData !== 'undefined') {
        localStorage.setItem('systemUsers', JSON.stringify(usersData.users));
    }
}

// تهيئة إدارة المستخدمين
function initUserManagement() {
    const usersTabItem = document.getElementById('usersTabItem');
    if (usersTabItem) {
        usersTabItem.style.display = 'block';
    }
    loadUsers();
}

// تحميل المستخدمين
function loadUsers() {
    if (typeof usersData === 'undefined') return;
    
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    const users = usersData.getAllUsers();
    tbody.innerHTML = '';

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">لا توجد مستخدمين</td></tr>';
        return;
    }

    users.forEach((user, index) => {
        const row = document.createElement('tr');
        let roleText = 'موظف';
        if (user.role === 'administrator') roleText = 'مدير';
        else if (user.role === 'supervisor') roleText = 'مشرف';
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.username}</td>
            <td><span class="badge bg-primary">${roleText}</span></td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editUser(${user.id})" title="تعديل">
                    <i class="bi bi-pencil"></i>
                </button>
                ${user.role !== 'administrator' ? `
                    <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})" title="حذف">
                        <i class="bi bi-trash"></i>
                    </button>
                ` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

// عرض نافذة إضافة مستخدم
function showAddUserModal() {
    // يمكن إضافة modal هنا
    const name = prompt('أدخل اسم المستخدم:');
    if (!name) return;
    
    const username = prompt('أدخل اسم المستخدم (username):');
    if (!username) return;
    
    const password = prompt('أدخل كلمة المرور:');
    if (!password) return;
    
    const role = prompt('أدخل الدور (administrator/supervisor/employee):');
    if (!role || !['administrator', 'supervisor', 'employee'].includes(role)) {
        alert('الدور غير صحيح');
        return;
    }

    const newUser = usersData.addUser({
        name: name,
        username: username,
        password: password,
        role: role
    });

    if (newUser) {
        saveUsersToStorage();
        loadUsers();
        showSuccess('تم إضافة المستخدم بنجاح');
    }
}

// تعديل مستخدم
function editUser(userId) {
    const user = usersData.users.find(u => u.id === userId);
    if (!user) return;

    const newName = prompt('اسم المستخدم الجديد:', user.name);
    if (!newName) return;

    const newPassword = prompt('كلمة المرور الجديدة (اتركه فارغاً للاحتفاظ بالقديمة):');
    
    const updateData = { name: newName };
    if (newPassword) {
        updateData.password = newPassword;
    }

    usersData.updateUser(userId, updateData);
    saveUsersToStorage();
    loadUsers();
    showSuccess('تم تحديث المستخدم بنجاح');
}

// حذف مستخدم
function deleteUser(userId) {
    const user = usersData.users.find(u => u.id === userId);
    if (!user) return;

    if (confirm(`هل أنت متأكد من حذف المستخدم "${user.name}"؟`)) {
        usersData.deleteUser(userId);
        saveUsersToStorage();
        loadUsers();
        showSuccess('تم حذف المستخدم بنجاح');
    }
}

// تحديث الإحصائيات
function updateStatistics() {
    const formData = sessionManager.getFormData();
    const reports = sessionManager.getReports();
    
    // إجمالي الخطابات
    const totalReports = formData ? 1 : 0;
    document.getElementById('totalReports').textContent = totalReports;

    // المستخدمون النشطون
    const logs = sessionManager.getLoginLogs();
    const activeUsers = new Set(logs.filter(log => log.action === 'login').map(log => log.username)).size;
    document.getElementById('activeUsers').textContent = activeUsers;

    // إجمالي المخالفات
    const totalViolations = formData && formData.violations ? formData.violations.length : 0;
    document.getElementById('totalViolations').textContent = totalViolations;
}

// بدء عداد الجلسة
function startSessionTimer() {
    const loginTime = sessionManager.loginTime;
    if (!loginTime) return;

    setInterval(() => {
        const now = new Date();
        const login = new Date(loginTime);
        const diff = Math.floor((now - login) / 1000 / 60); // بالدقائق
        document.getElementById('sessionTime').textContent = diff;
    }, 60000); // تحديث كل دقيقة
}

// تحديث رمز الأمان
function updateSecurityCode() {
    const newCode = document.getElementById('newSecurityCode').value;
    const confirmCode = document.getElementById('confirmSecurityCode').value;

    if (!newCode || !confirmCode) {
        showErrorAlert('الرجاء إدخال رمز الأمان وتأكيده');
        return;
    }

    if (newCode !== confirmCode) {
        showErrorAlert('رمز الأمان غير متطابق');
        return;
    }

    if (newCode.length < 4) {
        showErrorAlert('رمز الأمان يجب أن يكون 4 أحرف على الأقل');
        return;
    }

    // حفظ رمز الأمان الجديد
    localStorage.setItem('securityCode', newCode);
    
    // حفظ نوع المستخدم (افتراضي: موظف)
    const userType = localStorage.getItem('userType') || 'employee';
    localStorage.setItem('userType', userType);

    showSuccess('تم تحديث رمز الأمان بنجاح');
    
    // مسح الحقول
    document.getElementById('newSecurityCode').value = '';
    document.getElementById('confirmSecurityCode').value = '';
}

// تحديث النصوص الثابتة
function updateStaticTexts() {
    const headerText = document.getElementById('headerText').value;
    const footerText = document.getElementById('footerText').value;

    localStorage.setItem('headerText', headerText);
    localStorage.setItem('footerText', footerText);

    showSuccess('تم حفظ النصوص بنجاح');
}

// تحميل الإعدادات
function loadSettings() {
    const headerText = localStorage.getItem('headerText') || 'المديرية العامة للدفاع المدني';
    const footerText = localStorage.getItem('footerText') || 'جميع الحقوق محفوظة';
    const enableImageUpload = localStorage.getItem('enableImageUpload') !== 'false';

    document.getElementById('headerText').value = headerText;
    document.getElementById('footerText').value = footerText;
    document.getElementById('enableImageUpload').checked = enableImageUpload;

    // معالج تغيير إعداد رفع الصور
    document.getElementById('enableImageUpload').addEventListener('change', function() {
        localStorage.setItem('enableImageUpload', this.checked);
        showSuccess('تم تحديث إعداد رفع الصور');
    });
}

// عرض الخطاب
function viewReport(id) {
    // سيتم تنفيذ هذا لاحقاً
    alert('عرض الخطاب - سيتم تنفيذ هذه الوظيفة لاحقاً');
}

// تعديل الخطاب
function editReport(id) {
    // إعادة التوجيه إلى صفحة النموذج
    window.location.href = 'form.html';
}

// حذف الخطاب
function deleteReport(id) {
    if (confirm('هل أنت متأكد من حذف هذا الخطاب؟')) {
        sessionManager.clearFormData();
        sessionManager.clearSessionData();
        showSuccess('تم حذف الخطاب بنجاح');
        loadReports();
        updateStatistics();
    }
}
