// Custom Header Component
class CustomHeader extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <header class="fixed top-0 left-0 right-0 bg-white shadow-lg z-40 transition-all duration-300">
                <nav class="container mx-auto px-4 py-4">
                    <div class="flex items-center justify-between">
                        <!-- Logo -->
                        <a href="index.html" class="flex items-center space-x-2">
                            <span class="text-2xl font-bold text-blue-600">DIGILOWEN</span>
                        </a>

                        <!-- Desktop Navigation -->
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="index.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Accueil</a>
                            <a href="index.html#services" class="text-gray-700 hover:text-blue-600 transition duration-300">Services</a>
                            <a href="portfolio.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Portfolio</a>
                            <a href="contact.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Contact</a>
                            
                            <!-- Auth Links -->
                            <div class="guest-element flex items-center space-x-4">
                                <a href="login.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Connexion</a>
                                <a href="register.html" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                                    S'inscrire
                                </a>
                            </div>
                            
                            <div class="auth-element hidden items-center space-x-4">
                                <a href="dashboard.html" class="text-gray-700 hover:text-blue-600 transition duration-300">
                                    <span class="user-info"></span>
                                </a>
                                <button class="logout-btn bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300">
                                    Déconnexion
                                </button>
                            </div>

                            <!-- Admin Link -->
                            <a href="admin-login.html" class="text-gray-700 hover:text-blue-600 transition duration-300 text-sm flex items-center">
                                <i data-feather="settings" class="w-4 h-4 mr-1"></i>Admin
                            </a>
                        </div>

                        <!-- Mobile Menu Button -->
                        <button class="md:hidden mobile-menu-btn">
                            <i data-feather="menu" class="w-6 h-6"></i>
                        </button>
                    </div>

                    <!-- Mobile Navigation -->
                    <div class="mobile-menu hidden md:hidden mt-4 pb-4">
                        <div class="flex flex-col space-y-4">
                            <a href="index.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Accueil</a>
                            <a href="index.html#services" class="text-gray-700 hover:text-blue-600 transition duration-300">Services</a>
                            <a href="portfolio.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Portfolio</a>
                            <a href="contact.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Contact</a>
                            
                            <div class="guest-element flex flex-col space-y-2 pt-4 border-t">
                                <a href="login.html" class="text-gray-700 hover:text-blue-600 transition duration-300">Connexion</a>
                                <a href="register.html" class="bg-blue-600 text-white px-4 py-2 rounded-lg text-center hover:bg-blue-700 transition duration-300">
                                    S'inscrire
                                </a>
                            </div>
                            
                            <div class="auth-element hidden flex flex-col space-y-2 pt-4 border-t">
                                <a href="dashboard.html" class="text-gray-700 hover:text-blue-600 transition duration-300 user-info"></a>
                                <button class="logout-btn bg-red-600 text-white px-4 py-2 rounded-lg text-center hover:bg-red-700 transition duration-300">
                                    Déconnexion
                                </button>
                            </div>

                            <!-- Admin Link Mobile -->
                            <div class="pt-4 border-t">
                                <a href="admin-login.html" class="text-gray-700 hover:text-blue-600 transition duration-300 text-sm flex items-center">
                                    <i data-feather="settings" class="w-4 h-4 mr-2"></i>Administration
                                </a>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        `;
        
        // Initialize mobile menu
        this.initMobileMenu();
        // Update auth status
        setTimeout(() => {
            if (window.auth) {
                window.auth.updateUI();
            }
        }, 100);
        
        // Initialize feather icons
        feather.replace();
    }

    initMobileMenu() {
        const menuBtn = this.querySelector('.mobile-menu-btn');
        const mobileMenu = this.querySelector('.mobile-menu');
        
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                const icon = menuBtn.querySelector('i');
                if (mobileMenu.classList.contains('hidden')) {
                    icon.setAttribute('data-feather', 'menu');
                } else {
                    icon.setAttribute('data-feather', 'x');
                }
                feather.replace();
            });
        }
    }
}

customElements.define('custom-header', CustomHeader);