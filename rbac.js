// ملف rbac.js - نظام الحماية والصلاحيات الموحد
(function () {
    const securityCheck = JSON.parse(sessionStorage.getItem('pos_current_user'));

    // 1. لو مش عامل لوج إن، اطرده لصفحة الدخول فوراً
    if (!securityCheck) {
        window.location.replace("login.html");
        return;
    }

    const role = securityCheck.role ? securityCheck.role.trim().toLowerCase() : 'cashier';
    // نجيب اسم الصفحة اللي هو فاتحها دلوقتي
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // 2. الصفحة الرئيسية لكل دور (عشان لما ينطرد يرجع لصفحته مش نقطة البيع وخلاص)
    const defaultPages = {
        'admin': 'dashboard.html',      // الأدمن بيرجع للوحة التحكم
        'accountant': 'reports.html', // المحاسب بيرجع للوحة التحكم برضه
        'cashier': 'index.html',        // الكاشير بيرجع لنقطة البيع
        'supervisor': 'index.html'      // المشرف بيرجع لنقطة البيع
    };

    // 3. قائمة الممنوعات لكل دور (اكتب هنا اسم أي صفحة عايز تمنعها عن الدور ده)
    const restrictions = {
        'admin': [], // الأدمن مفيش حاجة ممنوعة عنه

        'accountant': [
            'index.html', // ممنوع من نقطة البيع
            'products.html', // ممنوع من الأصناف
            'settings.html', // ممنوع من الإعدادات
            'dashboard.html', // ممنوع من لوحة التحكم
        ],

        'cashier': [
            'dashboard.html', // ممنوع من لوحة التحكم
            'products.html', // ممنوع من الأصناف
            'reports.html', // ممنوع من التقارير
            'users.html', // ممنوع من الموظفين
            'settings.html' // ممنوع من الإعدادات
        ],

        'supervisor': [
            'dashboard.html', // ممنوع من لوحة التحكم
            'reports.html', // ممنوع من التقارير
            'users.html', // ممنوع من الموظفين
            'settings.html', // ممنوع من الإعدادات
        ]
    };

    // 4. جدار الحماية: لو الصفحة دي جوه قائمة الممنوعات بتاعته، اطرده لصفحته الرئيسية
    if (restrictions[role] && restrictions[role].includes(currentPage)) {
        alert("⛔ غير مصرح لك بالدخول لهذه الصفحة!");
        window.location.replace(defaultPages[role]);
        return;
    }

    // 5. تفعيل كلاس الصلاحية عشان الـ CSS يخفي الزراير من السايد بار
    document.addEventListener('DOMContentLoaded', () => {
        document.body.setAttribute('data-role', role);
        document.getElementById('topUserInfo').innerText = `👤 ${securityCheck.name}`;
    });
})();