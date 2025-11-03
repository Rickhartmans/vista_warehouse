// js/dashboard.js
// Depends on: config.js, utils.js, language.js, navigation.js (for showPage)

let currentPage = 'dashboard'; // Default page for dashboard module

function showDashboard() {
    console.log('DEBUG(dashboard.js): 📊 showDashboard() called.');
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('dashboard').style.display = 'flex';
    console.log("DASHBOARD: showDashboard called. CurrentUser:", window.currentUser); // DEBUG LOG
    console.log("DASHBOARD: isAdmin() check:", window.isAdmin()); // DEBUG LOG

    // Dynamically add 'Users' menu item for admin
    if (window.isAdmin()) {
        let usersMenuItem = document.querySelector('.sidebar-menu a[data-page="users"]');
        console.log("DASHBOARD: Existing Users menu item found (before check):", usersMenuItem); // DEBUG LOG
        if (!usersMenuItem) { // If the menu item doesn't exist, create it
            const ul = document.querySelector('.sidebar-menu ul');
            console.log("DASHBOARD: Sidebar UL element:", ul); // DEBUG LOG
            if (ul) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.className = 'menu-item';
                a.setAttribute('data-page', 'users');
                a.href = '#';
                a.onclick = () => window.showPage('users'); // Calls navigation.js showPage
                
                const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
                const usersMenuText = window.getTranslatedString('usersMenuItem', currentLang);

                a.innerHTML = `<i class="fas fa-users"></i> <span data-lang-key="usersMenuItem">${usersMenuText}</span>`;
                
                li.appendChild(a);
                ul.appendChild(li);
                console.log("DASHBOARD: Users menu item CREATED."); // DEBUG LOG
            } else {
                console.error("DASHBOARD: Could not find sidebar UL element to add Users menu item."); // DEBUG LOG
            }
        } else {
            console.log("DASHBOARD: Users menu item already exists. Not recreating."); // DEBUG LOG
        }
    } else {
        console.log("DASHBOARD: User is NOT admin. Users menu item will not be added/shown."); // DEBUG LOG
        // Explicitly remove the usersMenuItem if it somehow got rendered for a non-admin
        const existingUsersMenuItem = document.querySelector('.sidebar-menu li:has(a[data-page="users"])');
        if (existingUsersMenuItem) {
            existingUsersMenuItem.remove();
            console.log("DASHBOARD: Removed existing Users menu item for non-admin."); // DEBUG LOG
        }
    }

    loadDashboardData();
}

async function loadDashboardData() {
    console.log("DASHBOARD: loadDashboardData called."); // DEBUG LOG
    console.log("DASHBOARD: isAdmin() for dashboard stats:", window.isAdmin()); // DEBUG LOG
    try {
        const response = await window.apiCall('dashboard.php');
        const stats = response.data;
        const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

        console.log("DASHBOARD: Raw stats response from API:", stats); // DEBUG LOG

        if (window.isAdmin()) {
            console.log("DASHBOARD: Displaying admin stats."); // DEBUG LOG
            document.getElementById('totalItems').textContent = stats.total_inventory || 0;
            document.getElementById('pendingOrders').textContent = stats.pending_orders || 0;
            document.getElementById('recentReturns').textContent = stats.total_returns || 0;
            document.getElementById('lowStock').textContent = stats.low_stock || 0;
            document.getElementById('totalUsers').textContent = stats.total_users || 0;
        } else {
            console.log("DASHBOARD: Displaying user stats."); // DEBUG LOG
            document.getElementById('totalItems').textContent = stats.my_orders || 0;
            document.getElementById('pendingOrders').textContent = stats.my_pending_orders || 0;
            document.getElementById('recentReturns').textContent = stats.my_returns || 0;
            document.getElementById('lowStock').textContent = '-';
            document.getElementById('totalUsers').textContent = '-';
        }

        const ordersRes = await window.apiCall('orders.php');
        const returnsRes = await window.apiCall('returns.php');
        loadRecentActivity(ordersRes.data || [], returnsRes.data || []);
    } catch (error) {
        console.error('Failed to load dashboard:', error);
        window.showToast('failedToLoadDashboardData', 'error');
    }
}

function loadRecentActivity(orders, returns) {
    const activityList = document.getElementById('recentActivityList');
    activityList.innerHTML = '';
    
    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

    const combined = [
        ...orders.slice(0, 3).map(o => ({ ...o, type: 'order', date: o.datum, naam: o.naam, artikel: o.artikel })),
        ...returns.slice(0, 3).map(r => ({ ...r, type: 'return', date: r.inleverdatum, naam: r.naam, artikel: r.artikel }))
    ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

    if (combined.length === 0) {
        activityList.innerHTML = `<p style="text-align: center; padding: 10px;">${window.getTranslatedString('noRecentActivity', currentLang)}</p>`;
        return;
    }

    combined.forEach(item => {
        const div = document.createElement('div');
        div.className = 'activity-item';
        const icon = item.type === 'order' ? 'fa-shopping-cart' : 'fa-undo';
        const color = item.type === 'order' ? '#FF6600' : '#28a745'; // Using Vista Orange for orders, green for returns
        
        let activityText;
        if (item.type === 'order') {
            activityText = `${item.naam} ${window.getTranslatedString('orderedText', currentLang)} ${item.artikel}`;
        } else {
            activityText = `${item.naam} ${window.getTranslatedString('returnedText', currentLang)} ${item.artikel}`;
        }
        
        div.innerHTML = `
            <div class="activity-icon" style="background: ${color}; color: white;">
                <i class="fas ${icon}"></i>
            </div>
            <div class="activity-content">
                <p>${activityText}</p>
                <span class="activity-time">${new Date(item.date).toLocaleDateString(currentLang)}</span>
            </div>
        `;
        activityList.appendChild(div);
    });
}

// Expose globally
window.showDashboard = showDashboard;
window.loadDashboardData = loadDashboardData;
window.loadRecentActivity = loadRecentActivity;
window.currentPage = currentPage; // This will be updated by navigation.js
