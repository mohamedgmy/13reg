// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    
    // متغيرات عامة
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    let lastScrollTop = 0;
    let ticking = false;

    // وظيفة إخفاء وإظهار الهيدر عند التمرير
    function handleHeaderScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // إضافة كلاس scrolled عند التمرير
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // إخفاء الهيدر عند التمرير لأسفل وإظهاره عند التمرير لأعلى
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // التمرير لأسفل
            header.classList.add('hidden');
        } else {
            // التمرير لأعلى
            header.classList.remove('hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }

    // تحسين الأداء باستخدام requestAnimationFrame
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(handleHeaderScroll);
            ticking = true;
        }
    }

    // مستمع حدث التمرير
    window.addEventListener('scroll', function() {
        requestTick();
        ticking = false;
    });

    // وظيفة التنقل السلس
    function smoothScroll(target) {
        const targetElement = document.querySelector(target);
        if (targetElement) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // إضافة مستمعي الأحداث لروابط التنقل
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target);
            
            // إزالة الكلاس النشط من جميع الروابط
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            // إضافة الكلاس النشط للرابط المضغوط
            this.classList.add('active');
        });
    });

    // وظيفة تحديد القسم النشط أثناء التمرير
    function updateActiveSection() {
        const scrollPosition = window.scrollY + header.offsetHeight + 100;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // إزالة الكلاس النشط من جميع الروابط
                navLinks.forEach(link => link.classList.remove('active'));
                
                // إضافة الكلاس النشط للرابط المطابق
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    // مستمع حدث التمرير لتحديث القسم النشط
    window.addEventListener('scroll', updateActiveSection);

    // وظيفة تأثير الظهور التدريجي للعناصر
    function fadeInOnScroll() {
        const fadeElements = document.querySelectorAll('.service-card, .product-card, .feature, .contact-item');
        
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('fade-in', 'visible');
            }
        });
    }

    // إضافة كلاس fade-in للعناصر
    const animatedElements = document.querySelectorAll('.service-card, .product-card, .feature, .contact-item');
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
    });

    // مستمع حدث التمرير للتأثيرات
    window.addEventListener('scroll', fadeInOnScroll);
    
    // تشغيل التأثير عند التحميل
    fadeInOnScroll();

    // وظيفة تأثير hover للمنتجات
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // وظيفة تأثير hover للخدمات
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // وظيفة تأثير النقر على الأزرار العائمة
    const floatingButtons = document.querySelectorAll('.floating-btn');
    floatingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // تأثير الموجة عند النقر
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // وظيفة تحسين الأداء للصور
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // تشغيل تحميل الصور الكسول إذا كان متاحاً
    if ('IntersectionObserver' in window) {
        lazyLoadImages();
    }

    // وظيفة تأثير الكتابة المتحركة للعنوان الرئيسي
    function typeWriter() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            heroTitle.style.borderRight = '2px solid white';
            
            let i = 0;
            function type() {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, 100);
                } else {
                    heroTitle.style.borderRight = 'none';
                }
            }
            
            // تأخير بدء التأثير
            setTimeout(type, 1000);
        }
    }

    // تشغيل تأثير الكتابة
    typeWriter();

    // وظيفة تأثير العد التصاعدي (إذا كانت هناك أرقام)
    function animateNumbers() {
        const numbers = document.querySelectorAll('.counter');
        numbers.forEach(number => {
            const target = parseInt(number.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                number.textContent = Math.floor(current);
                
                if (current >= target) {
                    number.textContent = target;
                    clearInterval(timer);
                }
            }, 20);
        });
    }

    // وظيفة إضافة تأثيرات الحركة للعناصر
    function addAnimationClasses() {
        // تأثير للشعار
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.addEventListener('click', function() {
                this.style.animation = 'spin 1s ease-in-out';
                setTimeout(() => {
                    this.style.animation = '';
                }, 1000);
            });
        }

        // تأثير للأزرار
        const buttons = document.querySelectorAll('.btn, .contact-btn, .product-order-btn');
        buttons.forEach(button => {
            button.addEventListener('mousedown', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            button.addEventListener('mouseup', function() {
                this.style.transform = '';
            });
        });
    }

    // تشغيل إضافة التأثيرات
    addAnimationClasses();

    // وظيفة التحقق من حالة الاتصال
    function checkConnection() {
        if (!navigator.onLine) {
            showNotification('لا يوجد اتصال بالإنترنت', 'error');
        }
    }

    // وظيفة إظهار الإشعارات
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#e74c3c' : '#2ecc71'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // مستمعي أحداث الاتصال
    window.addEventListener('online', () => {
        showNotification('تم استعادة الاتصال بالإنترنت', 'success');
    });

    window.addEventListener('offline', () => {
        showNotification('انقطع الاتصال بالإنترنت', 'error');
    });

    // وظيفة تحسين الأداء
    function optimizePerformance() {
        // تأخير تحميل الخطوط غير الأساسية
        const fontLink = document.createElement('link');
        fontLink.rel = 'preload';
        fontLink.as = 'font';
        fontLink.type = 'font/woff2';
        fontLink.crossOrigin = 'anonymous';
        
        // تحسين الصور
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
            img.decoding = 'async';
        });
    }

    // تشغيل تحسينات الأداء
    optimizePerformance();

    // وظيفة التعامل مع الأخطاء
    window.addEventListener('error', function(e) {
        console.error('خطأ في الموقع:', e.error);
    });

    // وظيفة التحقق من دعم المتصفح للميزات
    function checkBrowserSupport() {
        if (!window.CSS || !CSS.supports('display', 'grid')) {
            showNotification('متصفحك قديم، قد لا تعمل بعض الميزات بشكل صحيح', 'warning');
        }
    }

    // تشغيل فحص دعم المتصفح
    checkBrowserSupport();

    // إضافة تأثير التمرير السلس للصفحة بالكامل
    if ('scrollBehavior' in document.documentElement.style) {
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    // وظيفة إضافة تأثيرات CSS المخصصة
    function addCustomStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                pointer-events: none;
            }
            
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .notification {
                font-family: 'Cairo', sans-serif;
                font-weight: 600;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
        `;
        document.head.appendChild(style);
    }

    // إضافة الأنماط المخصصة
    addCustomStyles();

    // تشغيل جميع الوظائف عند التحميل
    updateActiveSection();
    checkConnection();

    console.log('تم تحميل موقع مطابع الفن الماسي بنجاح! 🎉');
});

// وظائف إضافية للتفاعل
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// إضافة زر العودة للأعلى إذا لم يكن موجوداً
document.addEventListener('DOMContentLoaded', function() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.onclick = scrollToTop;
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        border: none;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
        z-index: 999;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    backToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

