// Form Management JavaScript
let violations = [];
let images = [];
let violationCounter = 0;

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initForm();
    initSignatureCanvas();
    initImageUpload();
    loadDraft();
});

// تهيئة النموذج
function initForm() {
    // ملء قائمة الأيام
    const visitDaySelect = document.getElementById('visitDay');
    if (visitDaySelect) {
        weekDays.forEach(day => {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day;
            visitDaySelect.appendChild(option);
        });
    }

    // ملء قائمة الأحياء
    const neighborhoodSelect = document.getElementById('neighborhood');
    if (neighborhoodSelect) {
        neighborhoods.forEach(neighborhood => {
            const option = document.createElement('option');
            option.value = neighborhood;
            option.textContent = neighborhood;
            neighborhoodSelect.appendChild(option);
        });
    }

    // إضافة مخالفة افتراضية
    addViolation();

    // معالج إرسال النموذج
    const form = document.getElementById('violationForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// إضافة مخالفة جديدة
function addViolation() {
    violationCounter++;
    const violation = {
        id: violationCounter,
        chapter: '',
        code: '',
        description: '',
        severity: '',
        deadline: ''
    };
    violations.push(violation);
    renderViolations();
}

// حذف مخالفة
function removeViolation(id) {
    violations = violations.filter(v => v.id !== id);
    renderViolations();
}

// عرض المخالفات
function renderViolations() {
    const container = document.getElementById('violationsContainer');
    if (!container) return;

    container.innerHTML = '';

    violations.forEach((violation, index) => {
        const violationCard = document.createElement('div');
        violationCard.className = 'violation-card';
        violationCard.innerHTML = `
            <div class="violation-header">
                <div class="violation-number">${index + 1}</div>
                <button type="button" class="btn-remove-violation" onclick="removeViolation(${violation.id})">
                    <i class="bi bi-x"></i>
                </button>
            </div>
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">الباب</label>
                    <select class="form-select violation-chapter" data-id="${violation.id}" onchange="updateViolationChapter(${violation.id}, this.value)">
                        <option value="">اختر الباب</option>
                        <option value="1">الباب الأول</option>
                        <option value="2">الباب الثاني</option>
                        <option value="3">الباب الثالث</option>
                        <option value="4">الباب الرابع</option>
                    </select>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">رمز المخالفة</label>
                    <select class="form-select violation-code" data-id="${violation.id}" onchange="updateViolationCode(${violation.id}, this.value)">
                        <option value="">اختر الرمز</option>
                    </select>
                </div>
                <div class="col-md-12 mb-3">
                    <label class="form-label">وصف المخالفة</label>
                    <input type="text" class="form-control violation-description" data-id="${violation.id}" 
                           value="${violation.description}" readonly>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">جسامة</label>
                    <select class="form-select violation-severity" data-id="${violation.id}" onchange="updateViolationSeverity(${violation.id}, this.value)">
                        <option value="">اختر الجسامة</option>
                        <option value="low">خطورة منخفضة</option>
                        <option value="medium">خطورة متوسطة</option>
                        <option value="high">خطورة عالية</option>
                    </select>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">المهلة</label>
                    <select class="form-select violation-deadline" data-id="${violation.id}" onchange="updateViolationDeadline(${violation.id}, this.value)">
                        <option value="">اختر المهلة</option>
                        <option value="24h">24 ساعة</option>
                        <option value="48h">48 ساعة</option>
                        <option value="week">أسبوع</option>
                        <option value="month">شهر</option>
                    </select>
                </div>
            </div>
        `;
        container.appendChild(violationCard);

        // تعيين القيم المحفوظة
        if (violation.chapter) {
            const chapterSelect = violationCard.querySelector('.violation-chapter');
            chapterSelect.value = violation.chapter;
            updateViolationCodeOptions(violation.id, violation.chapter);
        }
        if (violation.code) {
            const codeSelect = violationCard.querySelector('.violation-code');
            codeSelect.value = violation.code;
            updateViolationDescription(violation.id);
        }
        if (violation.severity) {
            violationCard.querySelector('.violation-severity').value = violation.severity;
        }
        if (violation.deadline) {
            violationCard.querySelector('.violation-deadline').value = violation.deadline;
        }
    });
}

// تحديث الباب
function updateViolationChapter(id, chapter) {
    const violation = violations.find(v => v.id === id);
    if (violation) {
        violation.chapter = chapter;
        violation.code = '';
        violation.description = '';
        updateViolationCodeOptions(id, chapter);
    }
}

// تحديث خيارات الرموز
function updateViolationCodeOptions(id, chapter) {
    const violationCard = document.querySelector(`.violation-code[data-id="${id}"]`);
    if (!violationCard) return;

    violationCard.innerHTML = '<option value="">اختر الرمز</option>';
    
    if (chapter) {
        const codes = violationsData.getChapterCodes(parseInt(chapter));
        codes.forEach(code => {
            const option = document.createElement('option');
            option.value = code.code;
            option.textContent = `${code.code} - ${code.description}`;
            violationCard.appendChild(option);
        });
    }
}

// تحديث الرمز
function updateViolationCode(id, code) {
    const violation = violations.find(v => v.id === id);
    if (violation) {
        violation.code = code;
        updateViolationDescription(id);
    }
}

// تحديث الوصف
function updateViolationDescription(id) {
    const violation = violations.find(v => v.id === id);
    if (!violation || !violation.chapter || !violation.code) return;

    const description = violationsData.getViolationDescription(
        parseInt(violation.chapter),
        parseInt(violation.code)
    );
    violation.description = description;

    const descriptionInput = document.querySelector(`.violation-description[data-id="${id}"]`);
    if (descriptionInput) {
        descriptionInput.value = description;
    }
}

// تحديث الجسامة
function updateViolationSeverity(id, severity) {
    const violation = violations.find(v => v.id === id);
    if (violation) {
        violation.severity = severity;
    }
}

// تحديث المهلة
function updateViolationDeadline(id, deadline) {
    const violation = violations.find(v => v.id === id);
    if (violation) {
        violation.deadline = deadline;
    }
}

// تهيئة لوحة التوقيع
function initSignatureCanvas() {
    const canvases = ['inspectorSignature', 'managerSignature'];
    canvases.forEach(canvasId => {
        const canvas = document.getElementById(canvasId);
        if (canvas) {
            setupSignatureCanvas(canvas);
        }
    });
}

// إعداد لوحة التوقيع (مع دعم اللمس للجوال)
function setupSignatureCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    // تعيين حجم Canvas
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // دالة للحصول على إحداثيات اللمس أو الماوس
    function getCoordinates(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        if (e.touches && e.touches.length > 0) {
            return {
                x: (e.touches[0].clientX - rect.left) * scaleX,
                y: (e.touches[0].clientY - rect.top) * scaleY
            };
        } else {
            return {
                x: (e.clientX - rect.left) * scaleX,
                y: (e.clientY - rect.top) * scaleY
            };
        }
    }

    // بدء الرسم
    function startDrawing(e) {
        e.preventDefault();
        isDrawing = true;
        const coords = getCoordinates(e);
        lastX = coords.x;
        lastY = coords.y;
    }

    // الرسم
    function draw(e) {
        if (!isDrawing) return;
        e.preventDefault();
        const coords = getCoordinates(e);

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(coords.x, coords.y);
        ctx.stroke();

        lastX = coords.x;
        lastY = coords.y;
    }

    // إنهاء الرسم
    function stopDrawing(e) {
        if (isDrawing) {
            e.preventDefault();
            isDrawing = false;
        }
    }

    // أحداث الماوس (للكمبيوتر)
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);

    // أحداث اللمس (للجوال)
    canvas.addEventListener('touchstart', startDrawing, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDrawing, { passive: false });
    canvas.addEventListener('touchcancel', stopDrawing, { passive: false });

    // منع التمرير عند الرسم على الجوال
    canvas.addEventListener('touchmove', (e) => {
        if (isDrawing) {
            e.preventDefault();
        }
    }, { passive: false });
}

// مسح التوقيع
function clearSignature(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// الحصول على التوقيع كصورة
function getSignatureAsImage(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (canvas) {
        return canvas.toDataURL('image/png');
    }
    return null;
}

// تهيئة رفع الصور
function initImageUpload() {
    const uploadArea = document.getElementById('imageUploadArea');
    const fileInput = document.getElementById('imageInput');

    if (!uploadArea || !fileInput) return;

    // النقر على المنطقة
    fileInput.addEventListener('change', handleImageUpload);

    // السحب والإفلات
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        handleImageFiles(files);
    });
}

// معالجة رفع الصور
function handleImageUpload(e) {
    const files = e.target.files;
    handleImageFiles(files);
}

// معالجة ملفات الصور
function handleImageFiles(files) {
    Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                images.push({
                    id: Date.now() + Math.random(),
                    file: file,
                    dataUrl: e.target.result
                });
                renderImages();
            };
            reader.readAsDataURL(file);
        }
    });
}

// عرض الصور
function renderImages() {
    const container = document.getElementById('imagePreviewContainer');
    if (!container) return;

    container.innerHTML = '';

    images.forEach(image => {
        const imageItem = document.createElement('div');
        imageItem.className = 'image-preview-item';
        imageItem.innerHTML = `
            <img src="${image.dataUrl}" alt="Preview">
            <button type="button" class="btn-remove-image" onclick="removeImage('${image.id}')">
                <i class="bi bi-x"></i>
            </button>
        `;
        container.appendChild(imageItem);
    });
}

// حذف صورة
function removeImage(id) {
    images = images.filter(img => img.id !== id);
    renderImages();
}

// حفظ كمسودة
function saveDraft() {
    const formData = collectFormData();
    sessionManager.saveFormData(formData);
    showSuccess('تم حفظ البيانات كمسودة بنجاح');
}

// تحميل المسودة
function loadDraft() {
    const savedData = sessionManager.getFormData();
    if (!savedData) return;

    // ملء الحقول
    if (savedData.inspectorName) document.getElementById('inspectorName').value = savedData.inspectorName;
    if (savedData.inspectorRank) document.getElementById('inspectorRank').value = savedData.inspectorRank;
    if (savedData.visitHour) document.getElementById('visitHour').value = savedData.visitHour;
    if (savedData.visitDay) document.getElementById('visitDay').value = savedData.visitDay;
    if (savedData.visitDate) document.getElementById('visitDate').value = savedData.visitDate;
    if (savedData.establishmentName) document.getElementById('establishmentName').value = savedData.establishmentName;
    if (savedData.ownerName) document.getElementById('ownerName').value = savedData.ownerName;
    if (savedData.ownerId) document.getElementById('ownerId').value = savedData.ownerId;
    if (savedData.commercialRegister) document.getElementById('commercialRegister').value = savedData.commercialRegister;
    if (savedData.commercialRegisterDate) document.getElementById('commercialRegisterDate').value = savedData.commercialRegisterDate;
    if (savedData.mobileNumber) document.getElementById('mobileNumber').value = savedData.mobileNumber;
    if (savedData.neighborhood) document.getElementById('neighborhood').value = savedData.neighborhood;
    if (savedData.street) document.getElementById('street').value = savedData.street;
    if (savedData.attendance) document.getElementById('attendance').value = savedData.attendance;
    if (savedData.area) document.getElementById('area').value = savedData.area;
    if (savedData.activityType) document.getElementById('activityType').value = savedData.activityType;
    if (savedData.noticeTime) document.getElementById('noticeTime').value = savedData.noticeTime;
    if (savedData.noticeDate) document.getElementById('noticeDate').value = savedData.noticeDate;
    if (savedData.safetyRecord) document.getElementById('safetyRecord').value = savedData.safetyRecord;
    if (savedData.companionName) document.getElementById('companionName').value = savedData.companionName;
    if (savedData.companionId) document.getElementById('companionId').value = savedData.companionId;
    if (savedData.attendanceMobile) document.getElementById('attendanceMobile').value = savedData.attendanceMobile;
    if (savedData.managerStatement) document.getElementById('managerStatement').value = savedData.managerStatement;
    if (savedData.visitNumber) document.getElementById('visitNumber').value = savedData.visitNumber;

    // استعادة المخالفات
    if (savedData.violations) {
        violations = savedData.violations;
        violationCounter = Math.max(...violations.map(v => v.id), 0);
        renderViolations();
    }

    // استعادة الصور
    if (savedData.images) {
        images = savedData.images;
        renderImages();
    }
}

// جمع بيانات النموذج
function collectFormData() {
    const formData = {
        inspectorName: document.getElementById('inspectorName').value,
        inspectorRank: document.getElementById('inspectorRank').value,
        inspectorSignature: getSignatureAsImage('inspectorSignature'),
        visitHour: document.getElementById('visitHour').value,
        visitDay: document.getElementById('visitDay').value,
        visitDate: document.getElementById('visitDate').value,
        establishmentName: document.getElementById('establishmentName').value,
        ownerName: document.getElementById('ownerName').value,
        ownerId: document.getElementById('ownerId').value,
        commercialRegister: document.getElementById('commercialRegister').value,
        commercialRegisterDate: document.getElementById('commercialRegisterDate').value,
        mobileNumber: document.getElementById('mobileNumber').value,
        neighborhood: document.getElementById('neighborhood').value,
        street: document.getElementById('street').value,
        attendance: document.getElementById('attendance').value,
        area: document.getElementById('area').value,
        activityType: document.getElementById('activityType').value,
        noticeTime: document.getElementById('noticeTime').value,
        noticeDate: document.getElementById('noticeDate').value,
        photography: document.querySelector('input[name="photography"]:checked')?.value || 'no',
        safetyRecord: document.getElementById('safetyRecord').value,
        policeApproval: document.querySelector('input[name="policeApproval"]:checked')?.value || 'no',
        companionName: document.getElementById('companionName').value,
        companionId: document.getElementById('companionId').value,
        attendanceMobile: document.getElementById('attendanceMobile').value,
        obstruction: document.querySelector('input[name="obstruction"]:checked')?.value || 'no',
        managerStatement: document.getElementById('managerStatement').value,
        managerSignature: getSignatureAsImage('managerSignature'),
        visitNumber: document.getElementById('visitNumber').value,
        cooperation: document.querySelector('input[name="cooperation"]:checked')?.value || 'yes',
        violations: violations,
        images: images
    };

    return formData;
}

// معالجة إرسال النموذج
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = collectFormData();
    const errors = validateForm(formData);

    if (errors.length > 0) {
        showErrorAlert(errors.join('<br>'));
        return;
    }

    // حفظ البيانات
    sessionManager.saveFormData(formData);
    sessionManager.saveViolations(violations);

    // إنشاء المستندات
    createDocuments(formData);

    showSuccess('تم إنشاء المستندات بنجاح! سيتم توجيهك إلى صفحة المخرجات.');
    
    // إعادة التوجيه بعد ثانيتين
    setTimeout(() => {
        window.location.href = 'output.html';
    }, 2000);
}

// إنشاء المستندات
function createDocuments(formData) {
    // حفظ البيانات في sessionStorage للمستندات
    sessionManager.saveFormData(formData);
    
    // إعادة التوجيه لصفحة المخرجات
    window.location.href = 'output.html';
}
