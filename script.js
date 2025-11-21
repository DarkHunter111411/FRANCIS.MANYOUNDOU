// Main JavaScript for DIGILOWEN
document.addEventListener('DOMContentLoaded', function() {
    console.log('DIGILOWEN - Solutions Numériques chargé');
    
    // Initialize all functionality
    initApp();
});

function initApp() {
    initSmoothScrolling();
    initParallaxEffect();
    initImageLazyLoading();
    initServiceCards();
    initFormValidation();
    initMobileMenu();
    initScrollAnimations();
    initAuthForms();
    initContactForms();
    initProjectButtons();
}

// Initialisation des formulaires d'authentification
function initAuthForms() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Logout buttons
    const logoutButtons = document.querySelectorAll('.logout-btn');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', handleLogout);
    });
}

// Gestion de la connexion
async function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    const result = window.auth.login(email, password);
    
    if (result.success) {
        showNotification('Connexion réussie!', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showNotification(result.message, 'error');
    }
}

// Gestion de l'inscription
async function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        phone: formData.get('phone'),
        company: formData.get('company')
    };

    const result = window.auth.register(userData);
    
    if (result.success) {
        showNotification('Inscription réussie!', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showNotification(result.message, 'error');
    }
}

// Gestion de la déconnexion
function handleLogout() {
    window.auth.logout();
    showNotification('Déconnexion réussie', 'success');
}

// Initialisation des formulaires de contact
function initContactForms() {
    const contactForms = document.querySelectorAll('.contact-form');
    contactForms.forEach(form => {
        form.addEventListener('submit', handleContactForm);
    });
}

// Gestion des formulaires de contact
async function handleContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        company: formData.get('company'),
        service: formData.get('service'),
        message: formData.get('message'),
        budget: formData.get('budget')
    };

    const result = window.database.saveContact(contactData);
    
    if (result) {
        showNotification('Message envoyé avec succès! Nous vous recontacterons rapidement.', 'success');
        e.target.reset();
        
        // Redirection si l'utilisateur est connecté
        if (window.auth.isLoggedIn()) {
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
        }
    } else {
        showNotification('Erreur lors de l\'envoi du message', 'error');
    }
}

// Initialisation des boutons de projet
function initProjectButtons() {
    const projectButtons = document.querySelectorAll('.project-btn, .service-btn');
    projectButtons.forEach(btn => {
        btn.addEventListener('click', handleProjectAction);
    });
}

// Gestion des actions de projet
function handleProjectAction(e) {
    const button = e.target.closest('button');
    const action = button.dataset.action;
    const service = button.dataset.service;
    
    if (window.auth.isLoggedIn()) {
        switch(action) {
            case 'start-project':
                window.location.href = `project-form.html?service=${service}`;
                break;
            case 'get-quote':
                window.location.href = `contact.html?service=${service}`;
                break;
            case 'learn-more':
                window.location.href = `${service}.html`;
                break;
            default:
                window.location.href = `project-form.html?service=${service}`;
        }
    } else {
        showNotification('Veuillez vous connecter pour continuer', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }
}

// Systeme de notifications
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notif => notif.remove());

    const notification = document.createElement('div');
    notification.className = `custom-notification fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-black' :
        'bg-blue-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="ml-4 text-current hover:opacity-70" onclick="this.parentElement.parentElement.remove()">
                <i data-feather="x"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Initialize feather icons
    feather.replace();
}

// Existing functions remain the same...
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-section');
        if (parallax) {
            const rate = scrolled * -0.5;
            parallax.style.transform = `translate3d(0px, ${rate}px, 0px)`;
        }
    });
}

function initImageLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
}

function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        });
    });
}

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('border-red-500');
                } else {
                    field.classList.remove('border-red-500');
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
            }
        });
    });
}

function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .portfolio-item').forEach(el => {
        observer.observe(el);
    });
}

// Utility function to get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Auto-fill service type if provided in URL
document.addEventListener('DOMContentLoaded', function() {
    const serviceType = getUrlParameter('service');
    const projectTypeSelect = document.getElementById('projectType');
    const serviceSelect = document.getElementById('service');
    
    if (serviceType && projectTypeSelect) {
        projectTypeSelect.value = serviceType;
    }
    
    if (serviceType && serviceSelect) {
        serviceSelect.value = serviceType;
    }
});