// Authentication system
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check if user is logged in on page load
        const savedUser = localStorage.getItem('digilowen_current_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        }
    }

    register(userData) {
        // Validation
        if (!userData.email || !userData.password || !userData.fullName) {
            return { success: false, message: 'Tous les champs sont obligatoires' };
        }

        if (userData.password !== userData.confirmPassword) {
            return { success: false, message: 'Les mots de passe ne correspondent pas' };
        }

        if (window.database.emailExists(userData.email)) {
            return { success: false, message: 'Cet email est déjà utilisé' };
        }

        if (userData.password.length < 6) {
            return { success: false, message: 'Le mot de passe doit contenir au moins 6 caractères' };
        }

        // Register user
        const user = window.database.registerUser(userData);
        this.login(user.email, userData.password);
        
        return { success: true, message: 'Inscription réussie!', user };
    }

    login(email, password) {
        const user = window.database.loginUser(email, password);
        if (user) {
            this.currentUser = user;
            localStorage.setItem('digilowen_current_user', JSON.stringify(user));
            this.updateUI();
            return { success: true, message: 'Connexion réussie!', user };
        } else {
            return { success: false, message: 'Email ou mot de passe incorrect' };
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('digilowen_current_user');
        this.updateUI();
        window.location.href = 'index.html';
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    updateUI() {
        // Update navigation based on auth status
        const authElements = document.querySelectorAll('.auth-element');
        authElements.forEach(element => {
            if (this.isLoggedIn()) {
                element.classList.remove('hidden');
                element.classList.add('flex');
            } else {
                element.classList.add('hidden');
                element.classList.remove('flex');
            }
        });

        const guestElements = document.querySelectorAll('.guest-element');
        guestElements.forEach(element => {
            if (!this.isLoggedIn()) {
                element.classList.remove('hidden');
                element.classList.add('flex');
            } else {
                element.classList.add('hidden');
                element.classList.remove('flex');
            }
        });

        // Update user info in navigation
        const userInfoElements = document.querySelectorAll('.user-info');
        userInfoElements.forEach(element => {
            if (this.isLoggedIn()) {
                element.textContent = this.currentUser.fullName || this.currentUser.email;
            }
        });

        // Update dashboard link if exists
        const dashboardLinks = document.querySelectorAll('a[href="dashboard.html"]');
        dashboardLinks.forEach(link => {
            if (this.isLoggedIn()) {
                link.classList.remove('hidden');
            } else {
                link.classList.add('hidden');
            }
        });
    }

    // Check if user has specific role (for future use)
    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    // Get current user projects
    getUserProjects() {
        if (!this.isLoggedIn()) return [];
        return window.database.getProjectsByUserId(this.currentUser.id);
    }
}

// Create global auth instance
window.auth = new AuthSystem();