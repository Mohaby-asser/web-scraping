document.addEventListener('DOMContentLoaded', () => {
    // 1. التعامل مع رسالة الترحيب عند الضغط على الزر

    const welcomeButton = document.getElementById('welcome-btn');

    welcomeButton.addEventListener('click', () => {
        // يمكنك تغيير الرسالة هنا
        alert("أهلاً بك في ملف إنجازي الشخصي! سعيد باهتمامك.");

        // تغيير نص الزر بعد الضغط عليه لمرة واحدة
        welcomeButton.textContent = "شكراً لك!";
        welcomeButton.disabled = true;
    });

    // 2. تلوين عنصر التنقل (اختياري: لتحديد القسم الحالي)

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    // تفعيل خاصية المراقبة (Observer)
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // إزالة التنسيق النشط من كل الروابط
                navLinks.forEach(link => link.classList.remove('active'));
                
                // إضافة التنسيق النشط للرابط المطابق للقسم الظاهر
                const currentSectionId = entry.target.id;
                const activeLink = document.querySelector(`nav ul li a[href="#${currentSectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        threshold: 0.5 // عند ظهور 50% من القسم
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // إضافة تنسيق 'active' لـ CSS
    // يمكنك إضافة هذا السطر في نهاية ملف style.css:
    /*
    nav a.active {
        color: #ffc107; 
        border-bottom: 2px solid #ffc107;
    }
    */
});