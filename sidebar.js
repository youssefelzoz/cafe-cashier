// 1. كود الـ HTML الموحد للسايد بار (محدث بالصلاحيات الجديدة)
const sidebarHTML = `
    <aside class="sidebar">
        <div class="sidebar-header">
            <h2>Casablanca Cafe</h2>
            <div class="logo-icon">C</div>
        </div>

        <ul class="nav-links">
            <li class="admin-only"><a href="dashboard.html" class="single-link"><i class="bi bi-graph-up nav-icon"></i> لوحة التحكم</a></li>
            
            <li class="accordion-item">
                <button class="accordion-btn"><i class="bi bi-cart3 nav-icon"></i> المبيعات <i class="bi bi-chevron-down arrow"></i></button>
                <div class="accordion-content">
                    <a href="index.html" class="hide-from-accountant"><i class="bi bi-pc-display nav-icon"></i> الطلبات (POS)</a>
                    <a href="sales.html"><i class="bi bi-receipt nav-icon"></i> سجل الطلبات</a>
                    <a href="sales-return.html" class="hide-from-accountant"><i class="bi bi-arrow-counterclockwise nav-icon"></i> استرداد</a>
                </div>
            </li>
            
            <li class="accordion-item hide-from-cashier hide-from-supervisor">
                <button class="accordion-btn"><i class="bi bi-box-seam nav-icon"></i> المالية <i class="bi bi-chevron-down arrow"></i></button>
                <div class="accordion-content">
                    <a href="reports.html"><i class="bi bi-file-earmark-bar-graph nav-icon"></i> التقارير</a>
                    <a href="purchases.html"><i class="bi bi-cash-coin nav-icon"></i> المصروفات</a>
                </div>
            </li>
                
            <!-- 🪄 قائمة الإدارة والتشغيل: مخفية بالكامل عن الكاشير -->
            <li class="accordion-item hide-from-cashier">
                <button class="accordion-btn"><i class="bi bi-gear nav-icon"></i> الإدارة والتشغيل <i class="bi bi-chevron-down arrow"></i></button>
                <div class="accordion-content">
                    <!-- الموظفين: مخفية عن المشرف (تظهر للأدمن والمحاسب) -->
                    <a href="users.html" class="hide-from-supervisor"><i class="bi bi-person-vcard nav-icon"></i> الموظفين</a>
                    
                    <!-- العملاء: تظهر للجميع ما عدا الكاشير لأن القائمة الأب مخفية عنه -->
                    <a href="contacts.html"><i class="bi bi-people nav-icon"></i> العملاء والديون</a>
                    
                    <!-- الأصناف: مخفية عن المحاسب -->
                    <a href="products.html" class="hide-from-accountant"><i class="bi bi-cup-hot nav-icon"></i> الأصناف (menu)</a>
                </div>
            </li>
        </ul>

        <div class="sidebar-footer">
            <div class="footer-actions">
                <div style="display:flex;">
                    <div class="user-info-sidebar" id="topUserInfo">👤 تحميل...</div>
                    <div class="date-display-small" id="dateDisplay" style="display: none;"></div>
                </div>
                <div style="display: flex; gap: 5px;">
                    <button class="btn-sidebar hide-from-accountant" onclick="if(typeof confirmShiftEnd === 'function') confirmShiftEnd(); else alert('لتقفيل الوردية يرجى التوجه لصفحة المبيعات (POS) أو سجل الطلبات');" title="تقفيل الوردية" style="color: var(--success);"><i class="bi bi-door-closed"></i></button>
                    <a href="settings.html" class="btn-settings admin-only" title="الإعدادات"><i class="bi bi-gear-fill"></i></a>
                    <button class="btn-sidebar" onclick="if(confirm('⚠️ هل أنت متأكد من رغبتك في تسجيل الخروج؟')) { sessionStorage.removeItem('pos_current_user'); window.location.replace('login.html'); }" title="تسجيل خروج"><i class="bi bi-power"></i></button>
                </div>
            </div>
        </div>
    </aside>
`;

document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('sidebar-container');
    if (container) {
        container.innerHTML = sidebarHTML;
    }

    const securityCheck = JSON.parse(sessionStorage.getItem('pos_current_user'));
    if (securityCheck && securityCheck.role) {
        const userRole = securityCheck.role.trim().toLowerCase();
        document.body.setAttribute('data-role', userRole);
    }

    document.querySelectorAll('.accordion-btn').forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                this.nextElementSibling.style.maxHeight = null;
            } else {
                document.querySelectorAll('.accordion-btn').forEach(btn => {
                    btn.classList.remove('active');
                    btn.nextElementSibling.style.maxHeight = null;
                });
                this.classList.add('active');
                let safeHeight = this.nextElementSibling.scrollHeight + 50;
                this.nextElementSibling.style.maxHeight = safeHeight + "px";
            }
        });
    });

    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 950) {
            if (!e.target.closest('.sidebar')) {
                document.querySelectorAll('.accordion-btn.active').forEach(btn => {
                    btn.classList.remove('active');
                    btn.nextElementSibling.style.maxHeight = null;
                });
            }
        }
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.sidebar a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            const parentContent = link.closest('.accordion-content');
            if (parentContent) {
                parentContent.style.maxHeight = (parentContent.scrollHeight + 50) + "px";
                if (parentContent.previousElementSibling) {
                    parentContent.previousElementSibling.classList.add('active');
                }
            }
        }
    });

    if (securityCheck && document.getElementById('topUserInfo')) {
        document.getElementById('topUserInfo').innerText = '👤 ' + securityCheck.name;
    }
});