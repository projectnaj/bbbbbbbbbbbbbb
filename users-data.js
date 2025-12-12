// بيانات المستخدمين والصلاحيات
const usersData = {
    users: [
        {
            id: 1,
            name: 'مدير النظام',
            username: 'admin',
            password: 'admin',
            role: 'administrator',
            permissions: {
                canCreateReports: true,
                canEditReports: true,
                canDeleteReports: true,
                canViewDashboard: true,
                canManageUsers: true,
                canManageSettings: true,
                canViewLogs: true,
                canChangeSecurityCode: true
            }
        },
        {
            id: 2,
            name: 'موظف 1',
            username: 'employee1',
            password: '1234',
            role: 'employee',
            permissions: {
                canCreateReports: true,
                canEditReports: false,
                canDeleteReports: false,
                canViewDashboard: false,
                canManageUsers: false,
                canManageSettings: false,
                canViewLogs: false,
                canChangeSecurityCode: false
            }
        },
        {
            id: 3,
            name: 'موظف 2',
            username: 'employee2',
            password: '1234',
            role: 'employee',
            permissions: {
                canCreateReports: true,
                canEditReports: false,
                canDeleteReports: false,
                canViewDashboard: false,
                canManageUsers: false,
                canManageSettings: false,
                canViewLogs: false,
                canChangeSecurityCode: false
            }
        },
        {
            id: 4,
            name: 'مشرف',
            username: 'supervisor',
            password: 'super123',
            role: 'supervisor',
            permissions: {
                canCreateReports: true,
                canEditReports: true,
                canDeleteReports: false,
                canViewDashboard: true,
                canManageUsers: false,
                canManageSettings: false,
                canViewLogs: true,
                canChangeSecurityCode: false
            }
        }
    ],

    // الحصول على جميع المستخدمين
    getAllUsers() {
        return this.users;
    },

    // الحصول على مستخدم بالاسم
    getUserByUsername(username) {
        return this.users.find(user => user.username === username);
    },

    // التحقق من صحة بيانات الدخول
    validateLogin(username, password) {
        const user = this.getUserByUsername(username);
        if (!user) {
            return { success: false, message: 'اسم المستخدم غير صحيح' };
        }
        
        if (user.password !== password) {
            return { success: false, message: 'كلمة المرور غير صحيحة' };
        }

        return { 
            success: true, 
            user: {
                id: user.id,
                name: user.name,
                username: user.username,
                role: user.role,
                permissions: user.permissions
            }
        };
    },

    // الحصول على صلاحيات المستخدم
    getUserPermissions(username) {
        const user = this.getUserByUsername(username);
        return user ? user.permissions : null;
    },

    // إضافة مستخدم جديد (للمدير فقط)
    addUser(userData) {
        const newUser = {
            id: this.users.length + 1,
            ...userData,
            permissions: this.getDefaultPermissions(userData.role)
        };
        this.users.push(newUser);
        return newUser;
    },

    // الحصول على الصلاحيات الافتراضية حسب الدور
    getDefaultPermissions(role) {
        const defaultPermissions = {
            administrator: {
                canCreateReports: true,
                canEditReports: true,
                canDeleteReports: true,
                canViewDashboard: true,
                canManageUsers: true,
                canManageSettings: true,
                canViewLogs: true,
                canChangeSecurityCode: true
            },
            supervisor: {
                canCreateReports: true,
                canEditReports: true,
                canDeleteReports: false,
                canViewDashboard: true,
                canManageUsers: false,
                canManageSettings: false,
                canViewLogs: true,
                canChangeSecurityCode: false
            },
            employee: {
                canCreateReports: true,
                canEditReports: false,
                canDeleteReports: false,
                canViewDashboard: false,
                canManageUsers: false,
                canManageSettings: false,
                canViewLogs: false,
                canChangeSecurityCode: false
            }
        };
        
        return defaultPermissions[role] || defaultPermissions.employee;
    },

    // تحديث مستخدم
    updateUser(userId, userData) {
        const userIndex = this.users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            this.users[userIndex] = { ...this.users[userIndex], ...userData };
            return this.users[userIndex];
        }
        return null;
    },

    // حذف مستخدم
    deleteUser(userId) {
        const userIndex = this.users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            this.users.splice(userIndex, 1);
            return true;
        }
        return false;
    }
};

// حفظ المستخدمين في localStorage (للمدير فقط)
function saveUsersToStorage() {
    localStorage.setItem('systemUsers', JSON.stringify(usersData.users));
}

// تحميل المستخدمين من localStorage
function loadUsersFromStorage() {
    const savedUsers = localStorage.getItem('systemUsers');
    if (savedUsers) {
        try {
            const parsed = JSON.parse(savedUsers);
            if (Array.isArray(parsed) && parsed.length > 0) {
                usersData.users = parsed;
            }
        } catch (e) {
            console.error('Error loading users from storage:', e);
        }
    }
}

// تحميل المستخدمين عند تحميل الصفحة
loadUsersFromStorage();

