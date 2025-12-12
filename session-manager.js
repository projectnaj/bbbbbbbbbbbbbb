// Session Manager - إدارة الجلسات
class SessionManager {
    constructor() {
        this.currentUser = null;
        this.userName = null;
        this.userRole = null;
        this.userPermissions = null;
        this.loginTime = null;
        this.init();
    }

    init() {
        // التحقق من وجود جلسة نشطة
        const sessionData = sessionStorage.getItem('sessionData');
        if (sessionData) {
            const data = JSON.parse(sessionData);
            this.currentUser = data.username || data.user;
            this.userName = data.userName || data.user;
            this.userRole = data.role;
            this.userPermissions = data.permissions;
            this.loginTime = data.loginTime;
        }

        // تنظيف عند إغلاق الصفحة
        window.addEventListener('beforeunload', () => {
            // يمكن إضافة منطق إضافي هنا إذا لزم الأمر
        });
    }

    login(username, password) {
        // التحقق من بيانات المستخدم
        if (typeof usersData !== 'undefined') {
            const validation = usersData.validateLogin(username, password);
            if (!validation.success) {
                return validation;
            }

            const user = validation.user;

            // حفظ بيانات الجلسة
            const sessionData = {
                userId: user.id,
                userName: user.name,
                username: user.username,
                role: user.role,
                permissions: user.permissions,
                loginTime: new Date().toISOString()
            };

            sessionStorage.setItem('sessionData', JSON.stringify(sessionData));
            this.currentUser = user.username;
            this.userName = user.name;
            this.userRole = user.role;
            this.userPermissions = user.permissions;
            this.loginTime = sessionData.loginTime;

            // تسجيل الدخول في السجل
            this.logLogin(user.name, user.role);

            return { success: true, user: user };
        } else {
            // نظام قديم للتوافق (fallback)
            return this.legacyLogin(username, password);
        }
    }

    // نظام الدخول القديم (للتوافق)
    legacyLogin(securityCode) {
        let role = 'employee';
        
        if (securityCode === 'admin' || securityCode === 'Admin' || securityCode === 'ADMIN') {
            role = 'administrator';
        } else if (securityCode === '1234') {
            role = 'employee';
        } else {
            const savedCode = localStorage.getItem('securityCode');
            if (securityCode === savedCode) {
                const userType = localStorage.getItem('userType') || 'employee';
                role = userType;
            } else {
                return { success: false, message: 'رمز الأمان غير صحيح' };
            }
        }

        const sessionData = {
            user: securityCode,
            role: role,
            loginTime: new Date().toISOString()
        };

        sessionStorage.setItem('sessionData', JSON.stringify(sessionData));
        this.currentUser = sessionData.user;
        this.userRole = role;
        this.loginTime = sessionData.loginTime;

        this.logLogin(securityCode, role);
        return { success: true, role: role };
    }

    logout() {
        // تسجيل الخروج
        if (this.currentUser) {
            this.logLogout(this.currentUser, this.userRole);
        }

        // حذف جميع بيانات الجلسة
        sessionStorage.clear();
        this.currentUser = null;
        this.userRole = null;
        this.loginTime = null;

        // إعادة التوجيه لصفحة تسجيل الدخول
        window.location.href = 'index.html';
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getUserRole() {
        return this.userRole;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    getUserName() {
        return this.userName || this.currentUser;
    }

    getUserPermissions() {
        return this.userPermissions;
    }

    hasPermission(permission) {
        if (!this.userPermissions) return false;
        return this.userPermissions[permission] === true;
    }

    logLogin(username, role) {
        const logs = this.getLoginLogs();
        logs.push({
            username: username,
            role: role,
            action: 'login',
            timestamp: new Date().toISOString()
        });
        sessionStorage.setItem('loginLogs', JSON.stringify(logs));
    }

    logLogout(username, role) {
        const logs = this.getLoginLogs();
        logs.push({
            username: username,
            role: role,
            action: 'logout',
            timestamp: new Date().toISOString()
        });
        sessionStorage.setItem('loginLogs', JSON.stringify(logs));
    }

    getLoginLogs() {
        const logs = sessionStorage.getItem('loginLogs');
        return logs ? JSON.parse(logs) : [];
    }

    clearSessionData() {
        // حذف جميع البيانات المؤقتة
        const loginLogs = this.getLoginLogs();
        sessionStorage.clear();
        
        // إعادة حفظ سجل الدخول فقط (للوحة التحكم)
        if (loginLogs.length > 0) {
            sessionStorage.setItem('loginLogs', JSON.stringify(loginLogs));
        }
    }

    saveFormData(data) {
        sessionStorage.setItem('formData', JSON.stringify(data));
    }

    getFormData() {
        const data = sessionStorage.getItem('formData');
        return data ? JSON.parse(data) : null;
    }

    clearFormData() {
        sessionStorage.removeItem('formData');
    }

    saveViolations(violations) {
        sessionStorage.setItem('violations', JSON.stringify(violations));
    }

    getViolations() {
        const data = sessionStorage.getItem('violations');
        return data ? JSON.parse(data) : [];
    }

    saveReports(reports) {
        sessionStorage.setItem('reports', JSON.stringify(reports));
    }

    getReports() {
        const data = sessionStorage.getItem('reports');
        return data ? JSON.parse(data) : [];
    }
}

// إنشاء instance عام
const sessionManager = new SessionManager();

