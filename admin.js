// Admin JavaScript Functions
class AdminManager {
    constructor() {
        this.init();
    }

    init() {
        this.checkAdminAccess();
    }

    checkAdminAccess() {
        const adminUser = localStorage.getItem('digilowen_admin_user');
        if (!adminUser && !window.location.href.includes('admin-login.html')) {
            window.location.href = 'admin-login.html';
        }
    }

    // Dashboard functions
    loadDashboardStats() {
        const stats = window.database.getStats();
        const users = window.database.users || [];
        const projects = window.database.projects || [];
        const contacts = window.database.contacts || [];

        // Mettre à jour les statistiques
        document.getElementById('totalUsers').textContent = stats.totalUsers;
        document.getElementById('totalProjects').textContent = stats.totalProjects;
        document.getElementById('totalContacts').textContent = stats.totalContacts;
        
        // Calculer les revenus (simulation)
        const revenue = projects.reduce((total, project) => {
            const budget = project.budget || '1000-5000';
            const minBudget = parseInt(budget.split('-')[0]) || 1000;
            return total + minBudget;
        }, 0);
        document.getElementById('totalRevenue').textContent = revenue.toLocaleString() + '€';

        // Charger les utilisateurs récents
        this.loadRecentUsers(users.slice(-5).reverse());
        
        // Charger les projets récents
        this.loadRecentProjects(projects.slice(-5).reverse());
    }

    loadRecentUsers(users) {
        const container = document.getElementById('recentUsers');
        if (!container) return;

        if (users.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center">Aucun utilisateur</p>';
            return;
        }

        container.innerHTML = users.map(user => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                    <p class="font-semibold">${user.fullName || 'Non renseigné'}</p>
                    <p class="text-sm text-gray-600">${user.email}</p>
                </div>
                <span class="text-xs text-gray-500">${new Date(user.createdAt).toLocaleDateString('fr-FR')}</span>
            </div>
        `).join('');
    }

    loadRecentProjects(projects) {
        const container = document.getElementById('recentProjects');
        if (!container) return;

        if (projects.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center">Aucun projet</p>';
            return;
        }

        container.innerHTML = projects.map(project => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                    <p class="font-semibold">${project.name}</p>
                    <p class="text-sm text-gray-600">${this.getProjectTypeLabel(project.type)}</p>
                </div>
                <span class="text-xs text-gray-500">${new Date(project.createdAt).toLocaleDateString('fr-FR')}</span>
            </div>
        `).join('');
    }

    // Users management
    loadUsers() {
        const users = window.database.users || [];
        const container = document.getElementById('usersTable');
        
        if (users.length === 0) {
            container.innerHTML = '<tr><td colspan="6" class="px-4 py-8 text-center text-gray-500">Aucun utilisateur inscrit</td></tr>';
            return;
        }

        container.innerHTML = users.map(user => `
            <tr class="border-b hover:bg-gray-50">
                <td class="px-4 py-3">${user.fullName || 'Non renseigné'}</td>
                <td class="px-4 py-3">${user.email}</td>
                <td class="px-4 py-3">${user.phone || 'Non renseigné'}</td>
                <td class="px-4 py-3">${user.company || 'Non renseigné'}</td>
                <td class="px-4 py-3">${new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                <td class="px-4 py-3">
                    <button onclick="viewUser('${user.id}')" class="text-blue-600 hover:text-blue-800 mr-2" title="Voir les détails">
                        <i data-feather="eye" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteUser('${user.id}')" class="text-red-600 hover:text-red-800" title="Supprimer">
                        <i data-feather="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `).join('');

        feather.replace();
    }

    // Projects management
    loadProjects() {
        const projects = window.database.projects || [];
        const container = document.getElementById('projectsTable');
        
        if (projects.length === 0) {
            container.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-gray-500">Aucun projet soumis</td></tr>';
            return;
        }

        container.innerHTML = projects.map(project => `
            <tr class="border-b hover:bg-gray-50">
                <td class="px-4 py-3 font-semibold">${project.name}</td>
                <td class="px-4 py-3">${this.getProjectTypeLabel(project.type)}</td>
                <td class="px-4 py-3">${this.getBudgetLabel(project.budget)}</td>
                <td class="px-4 py-3">${this.getTimelineLabel(project.timeline)}</td>
                <td class="px-4 py-3">
                    <span class="px-2 py-1 rounded-full text-xs ${this.getStatusClass(project.status)}">
                        ${this.getStatusLabel(project.status)}
                    </span>
                </td>
                <td class="px-4 py-3">${new Date(project.createdAt).toLocaleDateString('fr-FR')}</td>
                <td class="px-4 py-3">
                    <button onclick="viewProject('${project.id}')" class="text-blue-600 hover:text-blue-800 mr-2" title="Voir les détails">
                        <i data-feather="eye" class="w-4 h-4"></i>
                    </button>
                    <button onclick="updateProjectStatus('${project.id}', 'in_progress')" class="text-green-600 hover:text-green-800 mr-2" title="Marquer en cours">
                        <i data-feather="play" class="w-4 h-4"></i>
                    </button>
                    <button onclick="updateProjectStatus('${project.id}', 'completed')" class="text-purple-600 hover:text-purple-800 mr-2" title="Marquer terminé">
                        <i data-feather="check" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteProject('${project.id}')" class="text-red-600 hover:text-red-800" title="Supprimer">
                        <i data-feather="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `).join('');

        feather.replace();
    }

    // Contacts management
    loadContacts() {
        const contacts = window.database.contacts || [];
        const container = document.getElementById('contactsTable');
        
        if (contacts.length === 0) {
            container.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-gray-500">Aucun message reçu</td></tr>';
            return;
        }

        container.innerHTML = contacts.map(contact => `
            <tr class="border-b hover:bg-gray-50">
                <td class="px-4 py-3 font-semibold">${contact.name}</td>
                <td class="px-4 py-3">${contact.email}</td>
                <td class="px-4 py-3">${this.getServiceLabel(contact.service)}</td>
                <td class="px-4 py-3">${this.getBudgetLabel(contact.budget)}</td>
                <td class="px-4 py-3">${new Date(contact.createdAt).toLocaleDateString('fr-FR')}</td>
                <td class="px-4 py-3">
                    <span class="px-2 py-1 rounded-full text-xs ${contact.read ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}">
                        ${contact.read ? 'Lu' : 'Non lu'}
                    </span>
                </td>
                <td class="px-4 py-3">
                    <button onclick="viewContact('${contact.id}')" class="text-blue-600 hover:text-blue-800 mr-2" title="Voir le message">
                        <i data-feather="eye" class="w-4 h-4"></i>
                    </button>
                    <button onclick="markContactRead('${contact.id}')" class="text-green-600 hover:text-green-800 mr-2" title="Marquer comme lu">
                        <i data-feather="check" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteContact('${contact.id}')" class="text-red-600 hover:text-red-800" title="Supprimer">
                        <i data-feather="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `).join('');

        feather.replace();
    }

    // Utility functions
    getProjectTypeLabel(type) {
        const types = {
            'web': 'Site Web',
            'mobile': 'Application Mobile',
            'ecommerce': 'E-commerce',
            'design': 'Design UI/UX',
            'marketing': 'Marketing Digital',
            'cloud': 'Solution Cloud',
            'other': 'Autre'
        };
        return types[type] || type;
    }

    getServiceLabel(service) {
        const services = {
            'web': 'Développement Web',
            'mobile': 'Applications Mobiles',
            'ecommerce': 'E-commerce',
            'design': 'Design UI/UX',
            'marketing': 'Marketing Digital',
            'cloud': 'Solutions Cloud',
            'other': 'Autre'
        };
        return services[service] || service;
    }

    getBudgetLabel(budget) {
        const budgets = {
            '1000-5000': '1 000€ - 5 000€',
            '5000-15000': '5 000€ - 15 000€',
            '15000-30000': '15 000€ - 30 000€',
            '30000+': '30 000€+'
        };
        return budgets[budget] || budget;
    }

    getTimelineLabel(timeline) {
        const timelines = {
            '1-3': '1-3 mois',
            '3-6': '3-6 mois',
            '6-12': '6-12 mois',
            '12+': 'Plus de 12 mois'
        };
        return timelines[timeline] || timeline;
    }

    getStatusLabel(status) {
        const statuses = {
            'submitted': 'Soumis',
            'in_progress': 'En cours',
            'completed': 'Terminé',
            'cancelled': 'Annulé'
        };
        return statuses[status] || status;
    }

    getStatusClass(status) {
        const classes = {
            'submitted': 'bg-blue-100 text-blue-800',
            'in_progress': 'bg-yellow-100 text-yellow-800',
            'completed': 'bg-green-100 text-green-800',
            'cancelled': 'bg-red-100 text-red-800'
        };
        return classes[status] || 'bg-gray-100 text-gray-800';
    }
}

// Global admin functions
function adminLogout() {
    localStorage.removeItem('digilowen_admin_user');
    window.location.href = 'admin-login.html';
}

function loadDashboardStats() {
    window.adminManager.loadDashboardStats();
}

function loadUsers() {
    window.adminManager.loadUsers();
}

function loadProjects() {
    window.adminManager.loadProjects();
}

function loadContacts() {
    window.adminManager.loadContacts();
}

function loadAnalytics() {
    // Services distribution
    const services = window.database.contacts?.reduce((acc, contact) => {
        acc[contact.service] = (acc[contact.service] || 0) + 1;
        return acc;
    }, {}) || {};

    const servicesChart = document.getElementById('servicesChart');
    if (Object.keys(services).length === 0) {
        servicesChart.innerHTML = '<p class="text-gray-500 text-center">Aucune donnée disponible</p>';
    } else {
        servicesChart.innerHTML = Object.entries(services).map(([service, count]) => `
            <div class="flex justify-between items-center mb-2">
                <span class="text-sm">${window.adminManager.getServiceLabel(service)}</span>
                <div class="flex items-center">
                    <span class="mr-2 text-sm font-medium">${count}</span>
                    <div class="w-32 bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-600 h-2 rounded-full" style="width: ${(count / Math.max(...Object.values(services))) * 100}%"></div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Registration trends (last 7 days)
    const registrationsChart = document.getElementById('registrationsChart');
    const users = window.database.users || [];
    const last7Days = Array.from({length: 7}, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toLocaleDateString('fr-FR');
    }).reverse();

    const registrationsByDay = last7Days.map(day => {
        return users.filter(user => new Date(user.createdAt).toLocaleDateString('fr-FR') === day).length;
    });

    registrationsChart.innerHTML = `
        <div class="flex items-end justify-between h-48 pt-4">
            ${registrationsByDay.map((count, index) => `
                <div class="flex flex-col items-center flex-1 mx-1">
                    <div class="text-xs text-gray-500 mb-1">${last7Days[index].split('/')[0]}/${last7Days[index].split('/')[1]}</div>
                    <div class="bg-blue-500 w-8 rounded-t transition-all duration-300" style="height: ${count * 20}px; max-height: 160px;"></div>
                    <div class="text-xs mt-1 font-medium">${count}</div>
                </div>
            `).join('')}
        </div>
    `;
}

// User management functions
function viewUser(userId) {
    const user = window.database.users.find(u => u.id === userId);
    if (user) {
        const modalContent = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-4">Détails de l'utilisateur</h3>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="font-medium">Nom complet:</span>
                                <span>${user.fullName || 'Non renseigné'}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-medium">Email:</span>
                                <span>${user.email}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-medium">Téléphone:</span>
                                <span>${user.phone || 'Non renseigné'}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-medium">Entreprise:</span>
                                <span>${user.company || 'Non renseigné'}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-medium">Date d'inscription:</span>
                                <span>${new Date(user.createdAt).toLocaleDateString('fr-FR')}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-medium">Statut:</span>
                                <span class="px-2 py-1 rounded-full text-xs ${user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                                    ${user.isActive ? 'Actif' : 'Inactif'}
                                </span>
                            </div>
                        </div>
                        <div class="mt-6 flex justify-end">
                            <button onclick="closeModal()" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-300">
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        showModal(modalContent);
    }
}

function deleteUser(userId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
        window.database.users = window.database.users.filter(u => u.id !== userId);
        window.database.saveToStorage('digilowen_users', window.database.users);
        loadUsers();
        loadDashboardStats();
        showNotification('Utilisateur supprimé avec succès', 'success');
    }
}

// Project management functions
function viewProject(projectId) {
    const project = window.database.projects.find(p => p.id === projectId);
    if (project) {
        const user = window.database.getUserById(project.userId);
        const modalContent = `
            <div class="modal-overlay">
                <div class="modal-content max-w-2xl">
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-4">Détails du projet</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <h4 class="font-semibold mb-2">Informations générales</h4>
                                <div class="space-y-2">
                                    <div><strong>Nom:</strong> ${project.name}</div>
                                    <div><strong>Type:</strong> ${window.adminManager.getProjectTypeLabel(project.type)}</div>
                                    <div><strong>Budget:</strong> ${window.adminManager.getBudgetLabel(project.budget)}</div>
                                    <div><strong>Délai:</strong> ${window.adminManager.getTimelineLabel(project.timeline)}</div>
                                    <div><strong>Statut:</strong> <span class="px-2 py-1 rounded-full text-xs ${window.adminManager.getStatusClass(project.status)}">${window.adminManager.getStatusLabel(project.status)}</span></div>
                                </div>
                            </div>
                            <div>
                                <h4 class="font-semibold mb-2">Client</h4>
                                <div class="space-y-2">
                                    <div><strong>Nom:</strong> ${user?.fullName || 'Non renseigné'}</div>
                                    <div><strong>Email:</strong> ${user?.email || 'Non renseigné'}</div>
                                    <div><strong>Téléphone:</strong> ${user?.phone || 'Non renseigné'}</div>
                                    <div><strong>Entreprise:</strong> ${user?.company || 'Non renseigné'}</div>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4">
                            <h4 class="font-semibold mb-2">Description</h4>
                            <p class="text-gray-700 bg-gray-50 p-3 rounded">${project.description}</p>
                        </div>
                        ${project.features && project.features.length > 0 ? `
                            <div class="mt-4">
                                <h4 class="font-semibold mb-2">Fonctionnalités demandées</h4>
                                <div class="flex flex-wrap gap-2">
                                    ${project.features.map(feature => `<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">${feature}</span>`).join('')}
                                </div>
                            </div>
                        ` : ''}
                        ${project.additionalInfo ? `
                            <div class="mt-4">
                                <h4 class="font-semibold mb-2">Informations supplémentaires</h4>
                                <p class="text-gray-700 bg-gray-50 p-3 rounded">${project.additionalInfo}</p>
                            </div>
                        ` : ''}
                        <div class="mt-6 flex justify-end space-x-2">
                            <button onclick="closeModal()" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-300">
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        showModal(modalContent);
    }
}

function updateProjectStatus(projectId, newStatus) {
    const project = window.database.updateProjectStatus(projectId, newStatus);
    if (project) {
        loadProjects();
        showNotification('Statut du projet mis à jour', 'success');
    }
}

function deleteProject(projectId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ? Cette action est irréversible.')) {
        window.database.deleteProject(projectId);
        loadProjects();
        loadDashboardStats();
        showNotification('Projet supprimé avec succès', 'success');
    }
}

// Contact management functions
function viewContact(contactId) {
    const contact = window.database.contacts.find(c => c.id === contactId);
    if (contact) {
        const modalContent = `
            <div class="modal-overlay">
                <div class="modal-content max-w-2xl">
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-4">Message de contact</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <h4 class="font-semibold mb-2">Informations client</h4>
                                <div class="space-y-2">
                                    <div><strong>Nom:</strong> ${contact.name}</div>
                                    <div><strong>Email:</strong> ${contact.email}</div>
                                    <div><strong>Téléphone:</strong> ${contact.phone || 'Non renseigné'}</div>
                                    <div><strong>Entreprise:</strong> ${contact.company || 'Non renseigné'}</div>
                                </div>
                            </div>
                            <div>
                                <h4 class="font-semibold mb-2">Détails du projet</h4>
                                <div class="space-y-2">
                                    <div><strong>Service:</strong> ${window.adminManager.getServiceLabel(contact.service)}</div>
                                    <div><strong>Budget:</strong> ${window.adminManager.getBudgetLabel(contact.budget)}</div>
                                    <div><strong>Date:</strong> ${new Date(contact.createdAt).toLocaleDateString('fr-FR')}</div>
                                    <div><strong>Statut:</strong> <span class="px-2 py-1 rounded-full text-xs ${contact.read ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}">${contact.read ? 'Lu' : 'Non lu'}</span></div>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4">
                            <h4 class="font-semibold mb-2">Message</h4>
                            <p class="text-gray-700 bg-gray-50 p-3 rounded whitespace-pre-wrap">${contact.message}</p>
                        </div>
                        <div class="mt-6 flex justify-end space-x-2">
                            ${!contact.read ? `<button onclick="markContactRead('${contact.id}')" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300">Marquer comme lu</button>` : ''}
                            <button onclick="closeModal()" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-300">
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        showModal(modalContent);
    }
}

function markContactRead(contactId) {
    const contact = window.database.markContactAsRead(contactId);
    if (contact) {
        loadContacts();
        closeModal();
        showNotification('Message marqué comme lu', 'success');
    }
}

function deleteContact(contactId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce message ? Cette action est irréversible.')) {
        window.database.deleteContact(contactId);
        loadContacts();
        loadDashboardStats();
        showNotification('Message supprimé avec succès', 'success');
    }
}

// Export functions
function exportUsers() {
    const users = window.database.users || [];
    const csv = ['Nom,Email,Téléphone,Entreprise,Date inscription,Statut'];
    users.forEach(user => {
        csv.push(`"${user.fullName || ''}","${user.email}","${user.phone || ''}","${user.company || ''}","${new Date(user.createdAt).toLocaleDateString('fr-FR')}","${user.isActive ? 'Actif' : 'Inactif'}"`);
    });
    downloadCSV(csv.join('\n'), 'utilisateurs-digilowen.csv');
    showNotification('Export des utilisateurs terminé', 'success');
}

function exportContacts() {
    const contacts = window.database.contacts || [];
    const csv = ['Nom,Email,Téléphone,Entreprise,Service,Budget,Message,Date,Statut'];
    contacts.forEach(contact => {
        csv.push(`"${contact.name}","${contact.email}","${contact.phone || ''}","${contact.company || ''}","${window.adminManager.getServiceLabel(contact.service)}","${window.adminManager.getBudgetLabel(contact.budget)}","${contact.message.replace(/"/g, '""')}","${new Date(contact.createdAt).toLocaleDateString('fr-FR')}","${contact.read ? 'Lu' : 'Non lu'}"`);
    });
    downloadCSV(csv.join('\n'), 'contacts-digilowen.csv');
    showNotification('Export des contacts terminé', 'success');
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function filterProjects() {
    const filter = document.getElementById('projectFilter').value;
    loadProjects(); // Pour l'instant, on recharge tous les projets. Dans une vraie app, on filtrerait.
}

// Modal functions
function showModal(content) {
    const modal = document.createElement('div');
    modal.innerHTML = content;
    document.body.appendChild(modal);
    
    // Close modal on overlay click
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

// Notification function for admin
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform transition-transform duration-300 ${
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
    
    feather.replace();
}

// Initialize admin manager
window.adminManager = new AdminManager();