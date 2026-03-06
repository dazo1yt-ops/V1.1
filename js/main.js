/* ============================================
   فندق لوفينغ هومز للكلاب - هونغ كونغ
   الوظائف التفاعلية الرئيسية
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // تهيئة جميع الوظائف
    initThemeToggle();
    initLanguageToggle();
    initHeader();
    initMobileMenu();
    initScrollReveal();
    initSmoothScroll();
    initFormValidation();
    initAnimations();
    initAccessibility();
});

/* ============================================
   تبديل اللغة
   ============================================ */
function initLanguageToggle() {
    const languageToggle = document.getElementById('languageToggle');
    if (!languageToggle) return;

    const currentLang = localStorage.getItem('language') || 'ar';
    updateLanguageButtonText(currentLang);

    languageToggle.addEventListener('click', function() {
        const currentLang = localStorage.getItem('language') || 'ar';
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        setLanguage(newLang);
        updateLanguageButtonText(newLang);
    });
}

function updateLanguageButtonText(lang) {
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        languageToggle.textContent = lang === 'ar' ? 'EN' : 'العربية';
    }
}

/* ============================================
   تبديل الوضع المظلم والفاتح
   ============================================ */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    if (!themeToggle) return;

    // قراءة التفضيل المحفوظ عند تحميل الصفحة
    const savedTheme = localStorage.getItem('theme-mode');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // تعيين الوضع الأولي
    if (savedTheme) {
        htmlElement.classList.toggle('dark-mode', savedTheme === 'dark');
        updateThemeIcon(savedTheme === 'dark');
    } else if (systemPrefersDark) {
        htmlElement.classList.add('dark-mode');
        updateThemeIcon(true);
        localStorage.setItem('theme-mode', 'dark');
    } else {
        localStorage.setItem('theme-mode', 'light');
    }

    // معالج تبديل الوضع
    themeToggle.addEventListener('click', function() {
        htmlElement.classList.toggle('dark-mode');
        const isDarkMode = htmlElement.classList.contains('dark-mode');
        localStorage.setItem('theme-mode', isDarkMode ? 'dark' : 'light');
        updateThemeIcon(isDarkMode);
    });

    // تتبع تغييرات تفضيل النظام
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme-mode')) {
            htmlElement.classList.toggle('dark-mode', e.matches);
            updateThemeIcon(e.matches);
        }
    });
}

function updateThemeIcon(isDarkMode) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

/* ============================================
   الهيدر التفاعلي
   ============================================ */
function initHeader() {
    const header = document.querySelector('.header');
    
    if (!header) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const heroHeight = heroSection.offsetHeight;
            const isDarkMode = document.documentElement.classList.contains('dark-mode');
            
            if (window.scrollY > heroHeight / 2) {
                if (isDarkMode) {
                    header.style.background = 'rgba(10, 14, 39, 0.99)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                }
            } else {
                if (isDarkMode) {
                    header.style.background = 'rgba(10, 14, 39, 0.98)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                }
            }
        });
    }

    // تحديث الهيدر عند تبديل الوضع
    document.addEventListener('click', function(e) {
        if (e.target?.id === 'themeToggle' || e.target?.closest('#themeToggle')) {
            setTimeout(() => {
                const isDarkMode = document.documentElement.classList.contains('dark-mode');
                const heroSection = document.querySelector('.hero');
                if (heroSection) {
                    const heroHeight = heroSection.offsetHeight;
                    if (window.scrollY > heroHeight / 2) {
                        if (isDarkMode) {
                            header.style.background = 'rgba(10, 14, 39, 0.99)';
                        } else {
                            header.style.background = 'rgba(255, 255, 255, 0.98)';
                        }
                    }
                }
            }, 50);
        }
    });
}

/* ============================================
   القائمة المتنقلة (الموبايل)
   ============================================ */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ============================================
   تأثيرات الكشف عند التمرير
   ============================================ */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    if (reveals.length === 0) return;

    const revealOnScroll = function() {
        reveals.forEach(function(element) {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const revealPoint = 150;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
}

/* ============================================
   التمرير السلس
   ============================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   التحقق من صحة النموذج
   ============================================ */
function initFormValidation() {
    const forms = document.querySelectorAll('.contact-form');

    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = form.querySelector('input[name="name"]');
            const phone = form.querySelector('input[name="phone"]');
            const email = form.querySelector('input[name="email"]');
            const message = form.querySelector('textarea[name="message"]');

            let isValid = true;
            let errors = [];

            if (name && name.value.trim() === '') {
                isValid = false;
                errors.push('الرجاء إدخال الاسم');
                name.style.borderColor = '#e74c3c';
            } else if (name) {
                name.style.borderColor = '#e8e8e8';
            }

            if (phone && phone.value.trim() === '') {
                isValid = false;
                errors.push('الرجاء إدخال رقم الهاتف');
                phone.style.borderColor = '#e74c3c';
            } else if (phone && !/^[\d\s\+\-\(\)]+$/.test(phone.value)) {
                isValid = false;
                errors.push('الرجاء إدخال رقم هاتف صحيح');
                phone.style.borderColor = '#e74c3c';
            } else if (phone) {
                phone.style.borderColor = '#e8e8e8';
            }

            if (email && email.value.trim() === '') {
                isValid = false;
                errors.push('الرجاء إدخال البريد الإلكتروني');
                email.style.borderColor = '#e74c3c';
            } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                isValid = false;
                errors.push('الرجاء إدخال بريد إلكتروني صحيح');
                email.style.borderColor = '#e74c3c';
            } else if (email) {
                email.style.borderColor = '#e8e8e8';
            }

            if (message && message.value.trim() === '') {
                isValid = false;
                errors.push('الرجاء إدخال الرسالة');
                message.style.borderColor = '#e74c3c';
            } else if (message) {
                message.style.borderColor = '#e8e8e8';
            }

            if (isValid) {
                showNotification('شكراً لك! تم إرسال رسالتك بنجاح.', 'success');
                form.reset();
            } else {
                showNotification(errors[0], 'error');
            }
        });
    });
}

/* ============================================
   إظهار الإشعارات
   ============================================ */
function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">
            ${type === 'success' ? '✓' : '✕'}
        </span>
        <span class="notification-message">${message}</span>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 30px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: fadeInDown 0.3s ease;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(notification);

    setTimeout(function() {
        notification.style.animation = 'fadeInUp 0.3s ease';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

/* ============================================
   الوظائف الإضافية للتأثيرات
   ============================================ */
function initAnimations() {
    const cards = document.querySelectorAll('.service-card, .package-card, .about-feature');
    
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    initCounters();
    initActiveNavLink();
}

/* ============================================
   العدادات
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length === 0) return;

    const animateCounter = function(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = function() {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function(counter) {
        observer.observe(counter);
    });
}

/* ============================================
   الرابط النشط في القائمة
   ============================================ */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (sections.length === 0 || navLinks.length === 0) return;

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ============================================
   أدوات تيسير الوصول (تكبير/تصغير النص فقط)
   ============================================ */
let currentFontSize = 100;

function initAccessibility() {
    createAccessibilityToolbar();
    loadAccessibilitySettings();
}

function createAccessibilityToolbar() {
    const toolbar = document.createElement('div');
    toolbar.className = 'accessibility-toolbar';
    toolbar.innerHTML = `
        <button id="zoom-in" title="تكبير النص" aria-label="تكبير النص">
            <i class="fas fa-search-plus"></i>
            <span class="tooltip">تكبير النص</span>
        </button>
        <button id="zoom-out" title="تصغير النص" aria-label="تصغير النص">
            <i class="fas fa-search-minus"></i>
            <span class="tooltip">تصغير النص</span>
        </button>
        <div class="divider"></div>
        <button id="reset-accessibility" title="إعادة الضبط" aria-label="إعادة ضبط الإعدادات">
            <i class="fas fa-redo"></i>
            <span class="tooltip">إعادة الضبط</span>
        </button>
    `;
    
    document.body.appendChild(toolbar);
    
    document.getElementById('zoom-in').addEventListener('click', zoomIn);
    document.getElementById('zoom-out').addEventListener('click', zoomOut);
    document.getElementById('reset-accessibility').addEventListener('click', resetAccessibility);
}

function zoomIn() {
    if (currentFontSize < 150) {
        currentFontSize += 15;
        applyFontSize();
        saveAccessibilitySettings();
    }
}

function zoomOut() {
    if (currentFontSize > 70) {
        currentFontSize -= 15;
        applyFontSize();
        saveAccessibilitySettings();
    }
}

function applyFontSize() {
    document.documentElement.style.fontSize = currentFontSize + '%';
    
    document.documentElement.classList.remove('font-large', 'font-xlarge', 'font-small');
    
    if (currentFontSize > 115) {
        document.documentElement.classList.add('font-large');
    }
    if (currentFontSize > 130) {
        document.documentElement.classList.add('font-xlarge');
    }
    if (currentFontSize < 100) {
        document.documentElement.classList.add('font-small');
    }
}

function resetAccessibility() {
    currentFontSize = 100;
    document.documentElement.style.fontSize = '100%';
    document.documentElement.classList.remove('font-large', 'font-xlarge', 'font-small');
    localStorage.removeItem('accessibilityFontSize');
    showNotification('تم إعادة ضبط الإعدادات', 'success');
}

function saveAccessibilitySettings() {
    localStorage.setItem('accessibilityFontSize', currentFontSize);
}

function loadAccessibilitySettings() {
    const savedFontSize = localStorage.getItem('accessibilityFontSize');
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        applyFontSize();
    }
}

/* ============================================
   الوظائف العامة
   ============================================ */
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(function() {
            loader.remove();
        }, 500);
    }
});

function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

function openBookingModal() {
    const modal = document.querySelector('.booking-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeBookingModal() {
    const modal = document.querySelector('.booking-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

window.scrollToSection = scrollToSection;
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;

