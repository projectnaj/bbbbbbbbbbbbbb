// Document Generator - مولد المستندات
class DocumentGenerator {
    constructor() {
        this.formData = null;
        this.violationsData = null;
    }

    // تحميل البيانات
    loadData() {
        const formDataStr = sessionStorage.getItem('formData');
        if (formDataStr) {
            this.formData = JSON.parse(formDataStr);
        }
        
        // تحميل بيانات الرموز
        if (typeof violationsData !== 'undefined') {
            this.violationsData = violationsData;
        }
    }

    // إنشاء محضر الضبط
    generateArrestReport() {
        this.loadData();
        if (!this.formData) {
            throw new Error('لا توجد بيانات للعرض');
        }

        // فتح صفحة محضر الضبط (استخدام مسار نسبي)
        const path = 'templates/arrest-report.html';
        window.open(path, '_blank');
    }

    // إنشاء لائحة الادعاء
    generateClaimList() {
        this.loadData();
        if (!this.formData) {
            throw new Error('لا توجد بيانات للعرض');
        }

        // فتح صفحة لائحة الادعاء (استخدام مسار نسبي)
        const path = 'templates/claim-list.html';
        window.open(path, '_blank');
    }

    // إنشاء خطاب الإشعار
    generateNoticeLetter() {
        this.loadData();
        if (!this.formData) {
            throw new Error('لا توجد بيانات للعرض');
        }

        // فتح صفحة خطاب الإشعار (استخدام مسار نسبي)
        const path = 'templates/notice-letter.html';
        window.open(path, '_blank');
    }

    // إنشاء المستند النظامي
    generateRegulatoryDocument() {
        this.loadData();
        if (!this.formData) {
            throw new Error('لا توجد بيانات للعرض');
        }

        // فتح صفحة المستند النظامي (استخدام مسار نسبي)
        const path = 'templates/regulatory-document.html';
        window.open(path, '_blank');
    }

    // إنشاء خطاب الإحالة
    generateReferralLetter() {
        this.loadData();
        if (!this.formData) {
            throw new Error('لا توجد بيانات للعرض');
        }

        // سيتم إنشاء هذا لاحقاً
        alert('صفحة خطاب الإحالة قيد التطوير');
    }

    // إنشاء صفحات الصور
    generateImagePages() {
        this.loadData();
        if (!this.formData || !this.formData.images || this.formData.images.length === 0) {
            alert('لا توجد صور للعرض');
            return;
        }

        // فتح صفحة لكل صورة
        this.formData.images.forEach((image, index) => {
            setTimeout(() => {
                const imageWindow = window.open('', '_blank');
                imageWindow.document.write(`
                    <!DOCTYPE html>
                    <html lang="ar" dir="rtl">
                    <head>
                        <meta charset="UTF-8">
                        <title>صورة ${index + 1}</title>
                        <style>
                            body {
                                margin: 0;
                                padding: 20px;
                                text-align: center;
                                background: #f5f5f5;
                            }
                            img {
                                max-width: 100%;
                                max-height: 90vh;
                                object-fit: contain;
                                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                            }
                            @media print {
                                body { background: white; }
                            }
                        </style>
                    </head>
                    <body>
                        <img src="${image.dataUrl}" alt="صورة ${index + 1}">
                        <script>
                            window.onload = function() {
                                setTimeout(() => window.print(), 500);
                            };
                        </script>
                    </body>
                    </html>
                `);
                imageWindow.document.close();
            }, index * 500); // تأخير بسيط بين كل صورة
        });
    }

    // إنشاء جميع المستندات
    generateAllDocuments() {
        try {
            this.generateArrestReport();
            setTimeout(() => this.generateClaimList(), 1000);
            setTimeout(() => this.generateNoticeLetter(), 2000);
            setTimeout(() => this.generateImagePages(), 3000);
            
            showSuccess('تم إنشاء جميع المستندات بنجاح');
        } catch (error) {
            showErrorAlert('حدث خطأ: ' + error.message);
        }
    }

    // تصدير PDF (سيتم تنفيذها لاحقاً باستخدام jsPDF)
    exportToPDF(documentType) {
        // سيتم تنفيذ هذا باستخدام مكتبة jsPDF
        alert('تصدير PDF قيد التطوير');
    }
}

// إنشاء instance عام
const documentGenerator = new DocumentGenerator();
