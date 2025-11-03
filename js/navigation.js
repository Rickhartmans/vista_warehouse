// js/navigation.js
// Depends on: config.js, utils.js, language.js, dashboard.js, inventory.js, orders.js, returns.js, users.js

function showPage(pageName) {
    console.log('📄 Showing page:', pageName);
    
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    const menuItem = document.querySelector(`.menu-item[data-page="${pageName}"]`);
    if (menuItem) menuItem.classList.add('active');

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Dynamically create users page if it doesn't exist and user is admin
    if (pageName === 'users' && !document.getElementById('usersPage')) {
        createUsersPage(); // Defined in this module
    }

    const page = document.getElementById(`${pageName}Page`);
    if (page) page.classList.add('active');

    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
    const titles = {
        dashboard: window.getTranslatedString('dashboardPageTitle', currentLang),
        inventory: window.getTranslatedString('inventoryPageTitle', currentLang),
        orders: window.getTranslatedString('ordersPageTitle', currentLang),
        returns: window.getTranslatedString('returnsPageTitle', currentLang),
        users: window.getTranslatedString('usersPageTitle', currentLang),
        qrscan: window.getTranslatedString('qrScanPageTitle', currentLang)
    };
    document.getElementById('pageTitle').textContent = titles[pageName] || window.getTranslatedString('dashboardPageTitle', currentLang);
    window.currentPage = pageName; // Update global currentPage

    switch(pageName) {
        case 'inventory':
            if (!window.isAdmin()) {
                const btn = document.querySelector('#inventoryPage .btn-primary');
                if (btn) btn.style.display = 'none';
            } else {
                const btn = document.querySelector('#inventoryPage .btn-primary');
                if (btn) btn.style.display = 'inline-flex';
            }
            window.loadInventory(); // From inventory.js
            break;
        case 'orders':
            window.loadOrders(); // From orders.js
            window.initOrderSearch(); // From orders.js
            break;
        case 'returns':
            window.loadReturns(); // From returns.js
            window.initReturnSearch(); // From returns.js
            break;
        case 'users':
            if (window.isAdmin()) window.loadUsers(); // From users.js
            else window.showPage('dashboard');
            break;
        case 'dashboard':
            window.loadDashboardData(); // From dashboard.js
            break;
    }
}

function refreshCurrentPage() {
    window.showPage(window.currentPage);
}

function toggleTheme() {
    window.currentTheme = window.currentTheme === 'light' ? 'dark' : 'light'; // Update global currentTheme
    document.documentElement.setAttribute('data-theme', window.currentTheme);
    window.setStoredValue(window.CONFIG.STORAGE_KEYS.THEME, window.currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    document.querySelectorAll('#dashboardThemeToggle i').forEach(icon => {
        icon.className = window.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    });
}

function initTheme() {
    window.currentTheme = window.getStoredValue(window.CONFIG.STORAGE_KEYS.THEME, 'light'); // Set global currentTheme
    document.documentElement.setAttribute('data-theme', window.currentTheme);
    updateThemeIcon();
}

function createUsersPage() {
    const page = document.createElement('div');
    page.id = 'usersPage';
    page.className = 'page';
    page.innerHTML = `
        <div class="page-header">
            <h2 data-lang-key="usersPageTitle">Users</h2>
        </div>
        <div class="page-content">
            <input type="text" id="usersSearch" data-lang-key="userSearchPlaceholder" placeholder="${window.getTranslatedString('userSearchPlaceholder', window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en')}" class="form-control" style="margin-bottom: 1.5rem;">
            <table id="usersTable" class="data-table">
                <thead>
                    <tr>
                        <th data-lang-key="usernameLabel">Username</th>
                        <th data-lang-key="roleTableHeader">Role</th>
                        <th data-lang-key="actionsTableHeader">Actions</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
    `;
    document.querySelector('.main-content').appendChild(page);
    document.getElementById('usersSearch').addEventListener('input', window.debounce(window.filterUsers, 300)); // Calls users.js
    // Apply static translations to the newly created page elements
    window.applyStaticTranslations(window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en');
}

// Expose globally
window.showPage = showPage;
window.refreshCurrentPage = refreshCurrentPage;
window.toggleTheme = toggleTheme;
window.initTheme = initTheme;
window.createUsersPage = createUsersPage; // Exposed for dynamic creation
