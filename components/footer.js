// Custom Footer Component
class CustomFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <footer class="bg-gray-800 text-white">
                <div class="container mx-auto px-4 py-12">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <!-- Company Info -->
                        <div class="col-span-1 md:col-span-2">
                            <h3 class="text-2xl font-bold mb-4">DIGILOWEN</h3>
                            <p class="text-gray-300 mb-4">
                                Votre partenaire de confiance pour des solutions numériques innovantes 
                                et performantes. Nous transformons vos idées en réalité digitale.
                            </p>
                            <div class="flex space-x-4">
                                <a href="#" class="text-gray-300 hover:text-white transition duration-300">
                                    <i data-feather="facebook"></i>
                                </a>
                                <a href="#" class="text-gray-300 hover:text-white transition duration-300">
                                    <i data-feather="twitter"></i>
                                </a>
                                <a href="#" class="text-gray-300 hover:text-white transition duration-300">
                                    <i data-feather="linkedin"></i>
                                </a>
                                <a href="#" class="text-gray-300 hover:text-white transition duration-300">
                                    <i data-feather="instagram"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Liens Rapides</h4>
                            <ul class="space-y-2">
                                <li><a href="index.html" class="text-gray-300 hover:text-white transition duration-300">Accueil</a></li>
                                <li><a href="index.html#services" class="text-gray-300 hover:text-white transition duration-300">Services</a></li>
                                <li><a href="portfolio.html" class="text-gray-300 hover:text-white transition duration-300">Portfolio</a></li>
                                <li><a href="contact.html" class="text-gray-300 hover:text-white transition duration-300">Contact</a></li>
                            </ul>
                        </div>

                        <!-- Services -->
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Services</h4>
                            <ul class="space-y-2">
                                <li><a href="web-development.html" class="text-gray-300 hover:text-white transition duration-300">Développement Web</a></li>
                                <li><a href="mobile-apps.html" class="text-gray-300 hover:text-white transition duration-300">Applications Mobiles</a></li>
                                <li><a href="ecommerce.html" class="text-gray-300 hover:text-white transition duration-300">E-commerce</a></li>
                                <li><a href="digital-marketing.html" class="text-gray-300 hover:text-white transition duration-300">Marketing Digital</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    <!-- Bottom Bar -->
                    <div class="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                        <p class="text-gray-300 text-sm">
                            &copy; 2024 DIGILOWEN. Tous droits réservés.
                        </p>
                        <div class="flex space-x-6 mt-4 md:mt-0">
                            <a href="#" class="text-gray-300 hover:text-white text-sm transition duration-300">Mentions légales</a>
                            <a href="#" class="text-gray-300 hover:text-white text-sm transition duration-300">Politique de confidentialité</a>
                            <a href="#" class="text-gray-300 hover:text-white text-sm transition duration-300">Conditions d'utilisation</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
        
        // Initialize feather icons
        setTimeout(() => {
            feather.replace();
        }, 100);
    }
}

customElements.define('custom-footer', CustomFooter);