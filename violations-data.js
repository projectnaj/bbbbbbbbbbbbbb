// بيانات الرموز والمخالفات
const violationsData = {
    chapters: {
        chapter1: {
            name: 'الباب الأول',
            violations: {
                1: 'عدم وجود ترخيص دفاع مدني',
                2: 'انتهاء صلاحية الترخيص',
                3: 'عدم تجديد الترخيص',
                4: 'عدم وجود شهادة السلامة',
                5: 'عدم وجود خطة إخلاء'
            }
        },
        chapter2: {
            name: 'الباب الثاني',
            violations: {
                1: 'عدم وجود طفايات حريق',
                2: 'عدم صيانة طفايات الحريق',
                3: 'عدم وجود نظام إنذار حريق',
                4: 'عدم وجود نظام إطفاء آلي',
                5: 'عدم وجود مخارج طوارئ',
                6: 'إغلاق مخارج الطوارئ',
                7: 'عدم وجود إضاءة طوارئ',
                8: 'عدم وجود لافتات إرشادية'
            }
        },
        chapter3: {
            name: 'الباب الثالث',
            violations: {
                1: 'عدم وجود نظام تهوية',
                2: 'عدم صيانة نظام التهوية',
                3: 'عدم وجود نظام تصريف مياه',
                4: 'عدم وجود نظام صرف صحي',
                5: 'عدم وجود نظام كهربائي آمن'
            }
        },
        chapter4: {
            name: 'الباب الرابع',
            violations: {
                1: 'عدم وجود سجل السلامة',
                2: 'عدم تحديث سجل السلامة',
                3: 'عدم وجود تدريب للعاملين',
                4: 'عدم وجود معدات حماية شخصية',
                5: 'عدم وجود إسعافات أولية'
            }
        }
    },

    // الحصول على وصف المخالفة
    getViolationDescription(chapter, code) {
        const chapterKey = `chapter${chapter}`;
        if (this.chapters[chapterKey] && this.chapters[chapterKey].violations[code]) {
            return this.chapters[chapterKey].violations[code];
        }
        return '';
    },

    // الحصول على اسم الباب
    getChapterName(chapter) {
        const chapterKey = `chapter${chapter}`;
        if (this.chapters[chapterKey]) {
            return this.chapters[chapterKey].name;
        }
        return '';
    },

    // الحصول على رمز كامل
    getFullCode(chapter, code) {
        return `رمزه ${code} من ${this.getChapterName(chapter)}`;
    },

    // الحصول على جميع الأبواب
    getAllChapters() {
        return Object.keys(this.chapters).map((key, index) => ({
            id: index + 1,
            name: this.chapters[key].name,
            key: key
        }));
    },

    // الحصول على جميع رموز الباب
    getChapterCodes(chapter) {
        const chapterKey = `chapter${chapter}`;
        if (this.chapters[chapterKey]) {
            return Object.keys(this.chapters[chapterKey].violations).map(code => ({
                code: parseInt(code),
                description: this.chapters[chapterKey].violations[code]
            }));
        }
        return [];
    }
};

// قائمة الأحياء
const neighborhoods = [
    'المحمدية',
    'الخضرية',
    'الأثير',
    'الجلوية',
    'العنود',
    'العزيزية',
    'النخيل',
    'الخليج',
    'الزهور',
    'السلام',
    'الجوهرة',
    'الحمراء',
    'الربيع',
    'السوق',
    'العمامرة',
    'الدواسر',
    'البديع',
    'المزروعية',
    'الشاطئ الشرقي',
    'الشاطئ الغربي',
    'الدانة',
    'الرابية',
    'البحيرة'
];

// أيام الأسبوع
const weekDays = [
    'السبت',
    'الأحد',
    'الاثنين',
    'الثلاثاء',
    'الأربعاء',
    'الخميس',
    'الجمعة'
];

// مستويات الجسامة
const severityLevels = [
    { value: 'low', label: 'خطورة منخفضة' },
    { value: 'medium', label: 'خطورة متوسطة' },
    { value: 'high', label: 'خطورة عالية' }
];

// المهلات
const deadlines = [
    { value: '24h', label: '24 ساعة' },
    { value: '48h', label: '48 ساعة' },
    { value: 'week', label: 'أسبوع' },
    { value: 'month', label: 'شهر' }
];

// مرات الإشعار
const noticeTimes = [1, 2, 3, 4];

// أنواع الزيارات
const visitTypes = [
    { value: 'first', label: 'الأولى' },
    { value: 'second', label: 'الثانية' },
    { value: 'third', label: 'الثالثة' },
    { value: 'more', label: 'أكثر' }
];

