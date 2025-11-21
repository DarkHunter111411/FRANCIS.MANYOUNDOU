// Database simulation using localStorage
class Database {
    constructor() {
        this.users = this.loadFromStorage('digilowen_users') || [];
        this.projects = this.loadFromStorage('digilowen_projects') || [];
        this.contacts = this.loadFromStorage('digilowen_contacts') || [];
        
        // Initialize admin user if not exists
        this.initializeAdmin();
    }

    initializeAdmin() {
        // Check if we need to create default admin data
        if (!localStorage.getItem('digilowen_admin_initialized')) {
            // Create some sample data for demo
            if (this.users.length === 0) {
                this.users = [
                    {
                        id: '1',
                        fullName: 'Jean Dupont',
                        email: 'jean.dupont@example.com',
                        password: 'demo123',
                        phone: '+33 1 23 45 67 89',
                        company: 'Entreprise Test',
                        createdAt: new Date().toISOString(),
                        isActive: true
                    },
                    {
                        id: '2',
                        fullName: 'Marie Martin',
                        email: 'marie.martin@example.com',
                        password: 'demo123',
                        phone: '+33 1 34 56 78 90',
                        company: 'Startup Innovante',
                        createdAt: new Date(Date.now() - 86400000).toISOString(),
                        isActive: true
                    }
                ];
                this.saveToStorage('digilowen_users', this.users);
            }

            if (this.projects.length === 0) {
                this.projects = [
                    {
                        id: '1',
                        name: 'Site Web Corporate',
                        type: 'web',
                        description: 'Création d un site web vitrine pour une entreprise',
                        budget: '5000-15000',
                        timeline: '3-6',
                        features: ['responsive', 'seo'],
                        additionalInfo: 'Besoin d un design moderne et responsive',
                        userId: '1',
                        status: 'submitted',
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: '2',
                        name: 'Application Mobile Fitness',
                        type: 'mobile',
                        description: 'Développement d une application de suivi sportif',
                        budget: '15000-30000',
                        timeline: '6-12',
                        features: ['responsive', 'admin', 'api'],
                        additionalInfo: 'Intégration avec Apple Health et Google Fit',
                        userId: '2',
                        status: 'in_progress',
                        createdAt: new Date(Date.now() - 172800000).toISOString()
                    }
                ];
                this.saveToStorage('digilowen_projects', this.projects);
            }

            if (this.contacts.length === 0) {
                this.contacts = [
                    {
                        id: '1',
                        name: 'Marie Martin',
                        email: 'marie.martin@example.com',
                        phone: '+33 1 34 56 78 90',
                        company: 'Startup Innovante',
                        service: 'mobile',
                        budget: '15000-30000',
                        message: 'Bonjour, je souhaite développer une application mobile pour mon entreprise.',
                        read: false,
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: '2',
                        name: 'Pierre Durand',
                        email: 'pierre.durand@example.com',
                        phone: '+33 1 45 67 89 01',
                        company: 'Société Commerciale',
                        service: 'ecommerce',
                        budget: '30000+',
                        message: 'Nous avons besoin d une boutique en ligne avec gestion des stocks avancée.',
                        read: true,
                        createdAt: new Date(Date.now() - 86400000).toISOString()
                    }
                ];
                this.saveToStorage('digilowen_contacts', this.contacts);
            }

            localStorage.setItem('digilowen_admin_initialized', 'true');
        }
    }

    // User management
    registerUser(userData) {
        const user = {
            id: this.generateId(),
            ...userData,
            createdAt: new Date().toISOString(),
            isActive: true
        };
        this.users.push(user);
        this.saveToStorage('digilowen_users', this.users);
        return user;
    }

    loginUser(email, password) {
        return this.users.find(user => 
            user.email === email && 
            user.password === password && 
            user.isActive
        );
    }

    getUserById(id) {
        return this.users.find(user => user.id === id);
    }

    // Project management
    addProject(projectData) {
        const project = {
            id: this.generateId(),
            ...projectData,
            createdAt: new Date().toISOString(),
            status: 'submitted'
        };
        this.projects.push(project);
        this.saveToStorage('digilowen_projects', this.projects);
        return project;
    }

    getProjects() {
        return this.projects;
    }

    getProjectsByUserId(userId) {
        return this.projects.filter(project => project.userId === userId);
    }

    updateProjectStatus(projectId, status) {
        const project = this.projects.find(p => p.id === projectId);
        if (project) {
            project.status = status;
            this.saveToStorage('digilowen_projects', this.projects);
            return project;
        }
        return null;
    }

    deleteProject(projectId) {
        this.projects = this.projects.filter(p => p.id !== projectId);
        return this.saveToStorage('digilowen_projects', this.projects);
    }

    // Contact form submissions
    saveContact(contactData) {
        const contact = {
            id: this.generateId(),
            ...contactData,
            createdAt: new Date().toISOString(),
            read: false
        };
        this.contacts.push(contact);
        this.saveToStorage('digilowen_contacts', this.contacts);
        return contact;
    }

    markContactAsRead(contactId) {
        const contact = this.contacts.find(c => c.id === contactId);
        if (contact) {
            contact.read = true;
            this.saveToStorage('digilowen_contacts', this.contacts);
            return contact;
        }
        return null;
    }

    deleteContact(contactId) {
        this.contacts = this.contacts.filter(c => c.id !== contactId);
        return this.saveToStorage('digilowen_contacts', this.contacts);
    }

    // Utility methods
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving to storage:', error);
            return false;
        }
    }

    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading from storage:', error);
            return null;
        }
    }

    // Check if email exists
    emailExists(email) {
        return this.users.some(user => user.email === email);
    }

    // Get statistics
    getStats() {
        return {
            totalUsers: this.users.length,
            totalProjects: this.projects.length,
            totalContacts: this.contacts.length,
            unreadContacts: this.contacts.filter(c => !c.read).length,
            projectsByStatus: {
                submitted: this.projects.filter(p => p.status === 'submitted').length,
                in_progress: this.projects.filter(p => p.status === 'in_progress').length,
                completed: this.projects.filter(p => p.status === 'completed').length,
                cancelled: this.projects.filter(p => p.status === 'cancelled').length
            }
        };
    }
}

// Create global database instance
window.database = new Database();