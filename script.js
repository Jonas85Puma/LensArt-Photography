// ====== VARIABLES GLOBALES ======
const header = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const heroSlider = document.querySelector('.hero-slider');
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const sliderBtns = document.querySelectorAll('.slider-btn');
const portfolioFilter = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const portfolioLinks = document.querySelectorAll('.portfolio-link');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxBtns = document.querySelectorAll('.lightbox-btn');
const testimonialItems = document.querySelectorAll('.testimonial-item');
const testimonialBtns = document.querySelectorAll('.testimonial-btn');
const contactForm = document.querySelector('.contact-form form');
const statNumbers = document.querySelectorAll('.stat-number');

let currentSlide = 0;
let currentTestimonial = 0;
let currentLightboxImage = 0;
let lightboxImages = [];

// ====== PRELOADER ======
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 2000);
    });
}

// ====== NAVEGACIÓN MÓVIL ======
function initMobileMenu() {
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }
}

// ====== SCROLL SUAVE ======
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ====== EFECTOS DE SCROLL ======
function initScrollEffects() {
    window.addEventListener('scroll', throttle(() => {
        const scrollY = window.scrollY;
        
        // Header scroll effect
        if (scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        // Parallax effect para slides
        slides.forEach((slide, index) => {
            if (slide.classList.contains('active')) {
                const rate = scrollY * 0.5;
                slide.style.transform = `translateY(${rate}px)`;
            }
        });
    }, 16));
}

// ====== SLIDER DEL HERO ======
function initHeroSlider() {
    if (!slides.length) return;
    
    // Configurar imágenes de fondo
    slides.forEach(slide => {
        const bgImage = slide.getAttribute('data-bg');
        if (bgImage) {
            slide.style.backgroundImage = `url(${bgImage})`;
        }
    });
    
    // Auto-play slider
    setInterval(() => {
        nextSlide();
    }, 5000);
    
    // Event listeners para controles
    sliderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('next')) {
                nextSlide();
            } else {
                prevSlide();
            }
        });
    });
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// ====== FILTRO DE PORTAFOLIO ======
function initPortfolioFilter() {
    // Mostrar todos los elementos al cargar
    portfolioItems.forEach(item => {
        item.style.display = 'block';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    });
    
    portfolioFilter.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Actualizar botones activos
            portfolioFilter.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filtrar elementos
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ====== LIGHTBOX ======
function initLightbox() {
    // Recopilar todas las imágenes del portafolio
    portfolioItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            lightboxImages.push({
                src: img.src,
                alt: img.alt
            });
        }
    });
    
    // Event listeners para enlaces del portafolio
    portfolioLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentLightboxImage = index;
            openLightbox();
        });
    });
    
    // Event listeners para controles del lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    
    lightboxBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('next')) {
                nextLightboxImage();
            } else {
                prevLightboxImage();
            }
        });
    });
    
    // Cerrar lightbox con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
        if (e.key === 'ArrowRight' && lightbox.classList.contains('active')) {
            nextLightboxImage();
        }
        if (e.key === 'ArrowLeft' && lightbox.classList.contains('active')) {
            prevLightboxImage();
        }
    });
    
    // Cerrar lightbox al hacer clic fuera
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

function openLightbox() {
    const image = lightboxImages[currentLightboxImage];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextLightboxImage() {
    currentLightboxImage = (currentLightboxImage + 1) % lightboxImages.length;
    const image = lightboxImages[currentLightboxImage];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
}

function prevLightboxImage() {
    currentLightboxImage = (currentLightboxImage - 1 + lightboxImages.length) % lightboxImages.length;
    const image = lightboxImages[currentLightboxImage];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
}

// ====== SLIDER DE TESTIMONIOS ======
function initTestimonialsSlider() {
    if (!testimonialItems.length) return;
    
    // Auto-play testimonials
    setInterval(() => {
        nextTestimonial();
    }, 6000);
    
    // Event listeners para controles
    testimonialBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('next')) {
                nextTestimonial();
            } else {
                prevTestimonial();
            }
        });
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
    updateTestimonials();
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
    updateTestimonials();
}

function updateTestimonials() {
    testimonialItems.forEach((item, index) => {
        item.classList.toggle('active', index === currentTestimonial);
    });
}

// ====== ANIMACIONES DE SCROLL ======
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animaciones escalonadas para elementos hijos
                const staggerChildren = entry.target.querySelectorAll('.stagger-child');
                staggerChildren.forEach((child, index) => {
                    child.classList.add('will-animate');
                    setTimeout(() => {
                        child.classList.add('animate');
                    }, index * 150);
                });
            }
        });
    }, observerOptions);
    
    // Observar elementos con animaciones
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
        
        // Activar inmediatamente si ya está en el viewport
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.classList.add('animate');
            
            // Animaciones escalonadas para elementos hijos
            const staggerChildren = element.querySelectorAll('.stagger-child');
            staggerChildren.forEach((child, index) => {
                child.classList.add('will-animate');
                setTimeout(() => {
                    child.classList.add('animate');
                }, index * 150);
            });
        }
    });
}

// ====== CONTADOR DE ESTADÍSTICAS ======
function initStatsCounter() {
    const observerOptions = {
        threshold: 0.5
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 20);
}

// ====== VALIDACIÓN DE FORMULARIO ======
function initContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const date = formData.get('date');
            const message = formData.get('message');
            
            // Validación básica
            if (!name || !email || !service || !message) {
                showNotification('Por favor, completa todos los campos obligatorios', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Por favor, ingresa un email válido', 'error');
                return;
            }
            
            // Simular envío
            showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
            contactForm.reset();
            
            // Agregar efecto de envío
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// ====== EFECTOS DE HOVER PARA TARJETAS ======
function initCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    const portfolioCards = document.querySelectorAll('.portfolio-item');
    
    // Efectos para tarjetas de servicios
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efectos 3D para tarjetas de portafolio
    portfolioCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });
}

// ====== EFECTOS DE PARTÍCULAS ======
function initParticleEffects() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    hero.appendChild(particlesContainer);
    
    // Crear partículas flotantes
    for (let i = 0; i < 30; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(231, 76, 60, 0.3);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float ${Math.random() * 3 + 2}s ease-in-out infinite;
        animation-delay: ${Math.random() * 2}s;
    `;
    
    container.appendChild(particle);
    
    // Remover partícula después de un tiempo
    setTimeout(() => {
        if (container.contains(particle)) {
            container.removeChild(particle);
        }
    }, 10000);
}

// ====== LAZY LOADING DE IMÁGENES ======
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ====== EFECTOS DE RIPPLE PARA BOTONES ======
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => {
                if (button.contains(ripple)) {
                    button.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // Agregar keyframes para ripple
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ====== UTILIDADES ======
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ====== INICIALIZACIÓN ======
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initMobileMenu();
    initSmoothScroll();
    initScrollEffects();
    initHeroSlider();
    initPortfolioFilter();
    initLightbox();
    initTestimonialsSlider();
    initScrollAnimations();
    initStatsCounter();
    initContactForm();
    initCardEffects();
    initParticleEffects();
    initLazyLoading();
    initRippleEffect();
    
    // Configurar datos para contadores
    const statData = [
        { selector: '.stat-number[data-target="500"]', target: 500 },
        { selector: '.stat-number[data-target="1200"]', target: 1200 },
        { selector: '.stat-number[data-target="15"]', target: 15 }
    ];
    
    statData.forEach(stat => {
        const element = document.querySelector(stat.selector);
        if (element) {
            element.setAttribute('data-target', stat.target);
        }
    });
});

// ====== OPTIMIZACIÓN DE RENDIMIENTO ======
// Aplicar throttle a eventos de scroll
window.addEventListener('scroll', throttle(() => {
    // Código de scroll optimizado ya está en initScrollEffects
}, 16)); // ~60fps

// Optimizar resize events
window.addEventListener('resize', debounce(() => {
    // Reajustar elementos si es necesario
    if (window.innerWidth > 768) {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
    }
}, 250));

// ====== MANEJO DE ERRORES ======
window.addEventListener('error', (e) => {
    console.error('Error en LensArt Photography:', e.error);
});

// ====== ANALYTICS Y TRACKING ======
function trackEvent(category, action, label) {
    // Placeholder para analytics
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Trackear interacciones importantes
document.addEventListener('click', (e) => {
    if (e.target.matches('.btn-primary, .btn-secondary')) {
        trackEvent('Button', 'Click', e.target.textContent.trim());
    }
    
    if (e.target.matches('.portfolio-link')) {
        trackEvent('Portfolio', 'View', 'Image');
    }
    
    if (e.target.matches('.filter-btn')) {
        trackEvent('Portfolio', 'Filter', e.target.textContent.trim());
    }
});