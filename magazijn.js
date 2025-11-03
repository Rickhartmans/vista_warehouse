// Vista Warehouse - Fixed JavaScript with Debugging

const CONFIG = {
    API_BASE_URL: 'http://localhost:8000/api',
    STORAGE_KEYS: {
        TOKEN: 'vista_token',
        USER: 'vista_user',
        THEME: 'vista_theme'
    }
};

console.log('CONFIG:', CONFIG);

let currentUser = null;
let currentTheme = 'light';
let currentPage = 'dashboard';

// ==================== UTILITY FUNCTIONS ====================
function getStoredValue(key, defaultValue = null) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch {
        return defaultValue;
    }
}

function setStoredValue(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Failed to store value:', error);
    }
}

function isAdmin() {
    return currentUser && currentUser.role === 'admin';
}

function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

function showToast(message, type = 'info') {
    console.log(`Toast [${type}]:`, message);
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ==================== API CALL FUNCTION ====================
async function apiCall(endpoint, options = {}) {
    console.log(`🔄 API Call: ${endpoint}`, options);
    showLoading();
    
    try {
        const url = `${CONFIG.API_BASE_URL}/${endpoint}`;
        const token = getStoredValue(CONFIG.STORAGE_KEYS.TOKEN);
        
        const requestOptions = {
            method: options.method || 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            },
            ...(options.body && { body: options.body })
        };

        console.log(`📤 Sending to: ${url}`, requestOptions);

        const response = await fetch(url, requestOptions);
        const data = await response.json();

        console.log(`📥 Response from ${endpoint}:`, data);

        hideLoading();

        if (!response.ok) {
            console.error(`❌ API Error [${response.status}]:`, data.message);
            throw new Error(data.message || `HTTP ${response.status}`);
        }

        console.log(`✅ Success: ${endpoint}`);
        return data;
    } catch (error) {
        hideLoading();
        console.error(`❌ API Error:`, error);
        throw error;
    }
}

// ==================== AUTHENTICATION ====================
async function login(username, password) {
    console.log('🔐 Login attempt:', username);
    
    try {
        const response = await apiCall('login.php', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
        
        if (response.success) {
            setStoredValue(CONFIG.STORAGE_KEYS.TOKEN, response.data.token);
            setStoredValue(CONFIG.STORAGE_KEYS.USER, response.data.user);
            currentUser = response.data.user;
            
            console.log('✅ Login successful!', currentUser);
            showDashboard();
            showToast('Login successful!', 'success');
            clearAuthErrors();
        }
    } catch (error) {
        console.error('❌ Login failed:', error);
        showToast(error.message, 'error');
        document.getElementById('loginError').textContent = error.message;
        document.getElementById('loginError').classList.add('show');
    }
}

async function register(username, password, confirmPassword) {
    console.log('📝 Register attempt:', username);
    
    try {
        if (password !== confirmPassword) {
            throw new Error('Passwords do not match');
        }

        if (!username || !password) {
            throw new Error('Username and password are required');
        }

        console.log('📤 Sending registration to server...');
        
        const response = await apiCall('register.php', {
            method: 'POST',
            body: JSON.stringify({ 
                username, 
                password, 
                confirmPassword, 
                role: 'user' 
            })
        });

        console.log('✅ Registration response:', response);

        if (response.success) {
            setStoredValue(CONFIG.STORAGE_KEYS.TOKEN, response.data.token);
            setStoredValue(CONFIG.STORAGE_KEYS.USER, response.data.user);
            currentUser = response.data.user;

            console.log('✅ Registration successful!', currentUser);
            showDashboard();
            showToast('Registration successful!', 'success');
            clearAuthErrors();
        }
    } catch (error) {
        console.error('❌ Registration failed:', error);
        showToast(error.message, 'error');
        document.getElementById('registerError').textContent = error.message;
        document.getElementById('registerError').classList.add('show');
    }
}

function logout() {
    console.log('🚪 Logging out...');
    localStorage.removeItem(CONFIG.STORAGE_KEYS.TOKEN);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
    currentUser = null;
    
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('registerForm').style.display = 'none';
    clearAuthErrors();
}

function checkAuth() {
    const token = getStoredValue(CONFIG.STORAGE_KEYS.TOKEN);
    const user = getStoredValue(CONFIG.STORAGE_KEYS.USER);
    
    console.log('🔍 Checking auth... Token:', !!token, 'User:', user?.username);
    
    if (token && user) {
        currentUser = user;
        showDashboard();
        return true;
    }
    
    return false;
}

function clearAuthErrors() {
    document.getElementById('loginError').classList.remove('show');
    document.getElementById('registerError').classList.remove('show');
}

// ==================== DASHBOARD ====================
function showDashboard() {
    console.log('📊 Showing dashboard...');
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('dashboard').style.display = 'flex';
    document.getElementById('currentUser').textContent = `${currentUser.username} (${currentUser.role})`;

    if (isAdmin()) {
        let usersMenuItem = document.querySelector('.sidebar-menu a[data-page="users"]');
        if (!usersMenuItem) {
            const ul = document.querySelector('.sidebar-menu ul');
            if (ul) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.className = 'menu-item';
                a.setAttribute('data-page', 'users');
                a.href = '#';
                a.onclick = () => showPage('users');
                a.innerHTML = '<i class="fas fa-users"></i> <span>Users</span>';
                li.appendChild(a);
                ul.appendChild(li);
            }
        }
    }

    loadDashboardData();
}

async function loadDashboardData() {
    try {
        const response = await apiCall('dashboard.php');
        const stats = response.data;

        if (isAdmin()) {
            document.getElementById('totalItems').textContent = stats.total_inventory || 0;
            document.getElementById('pendingOrders').textContent = stats.pending_orders || 0;
            document.getElementById('recentReturns').textContent = stats.total_returns || 0;
            document.getElementById('lowStock').textContent = stats.low_stock || 0;
            document.getElementById('totalUsers').textContent = stats.total_users || 0;
        } else {
            document.getElementById('totalItems').textContent = stats.my_orders || 0;
            document.getElementById('pendingOrders').textContent = stats.my_pending_orders || 0;
            document.getElementById('recentReturns').textContent = stats.my_returns || 0;
            document.getElementById('lowStock').textContent = '-';
            document.getElementById('totalUsers').textContent = '-';
        }

        const ordersRes = await apiCall('orders.php');
        const returnsRes = await apiCall('returns.php');
        loadRecentActivity(ordersRes.data || [], returnsRes.data || []);
    } catch (error) {
        console.error('Failed to load dashboard:', error);
        showToast('Failed to load dashboard data', 'error');
    }
}

function loadRecentActivity(orders, returns) {
    const activityList = document.getElementById('recentActivityList');
    activityList.innerHTML = '';
    
    const combined = [
        ...orders.slice(0, 3).map(o => ({ ...o, type: 'order', date: o.datum })),
        ...returns.slice(0, 3).map(r => ({ ...r, type: 'return', date: r.inleverdatum }))
    ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

    combined.forEach(item => {
        const div = document.createElement('div');
        div.className = 'activity-item';
        const icon = item.type === 'order' ? 'fa-shopping-cart' : 'fa-undo';
        const color = item.type === 'order' ? '#2563eb' : '#10b981';
        const text = item.type === 'order' 
            ? `${item.naam} ordered ${item.artikel}`
            : `${item.naam} returned ${item.artikel}`;
        
        div.innerHTML = `
            <div class="activity-icon" style="background: ${color}; color: white;">
                <i class="fas ${icon}"></i>
            </div>
            <div class="activity-content">
                <p>${text}</p>
                <span class="activity-time">${new Date(item.date).toLocaleDateString()}</span>
            </div>
        `;
        activityList.appendChild(div);
    });
}

// ==================== PAGE NAVIGATION ====================
function showPage(pageName) {
    console.log('📄 Showing page:', pageName);
    
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    const menuItem = document.querySelector(`.menu-item[data-page="${pageName}"]`);
    if (menuItem) menuItem.classList.add('active');

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    if (pageName === 'users' && !document.getElementById('usersPage')) {
        createUsersPage();
    }

    const page = document.getElementById(`${pageName}Page`);
    if (page) page.classList.add('active');

    const titles = {
        dashboard: 'Dashboard',
        inventory: 'Inventory',
        orders: 'Orders',
        returns: 'Returns',
        users: 'Users',
        qrscan: 'QR Code Scanner'
    };
    document.getElementById('pageTitle').textContent = titles[pageName] || 'Dashboard';
    currentPage = pageName;

    switch(pageName) {
        case 'inventory':
            if (!isAdmin()) {
                const btn = document.querySelector('#inventoryPage .btn-primary');
                if (btn) btn.style.display = 'none';
            } else {
                const btn = document.querySelector('#inventoryPage .btn-primary');
                if (btn) btn.style.display = 'inline-flex';
            }
            loadInventory();
            break;
        case 'orders':
            loadOrders();
            initOrderSearch();
            break;
        case 'returns':
            loadReturns();
            initReturnSearch();
            break;
        case 'users':
            if (isAdmin()) loadUsers();
            else showPage('dashboard');
            break;
        case 'dashboard':
            loadDashboardData();
            break;
    }
}

function refreshCurrentPage() {
    showPage(currentPage);
}

// ==================== INVENTORY ====================
async function loadInventory() {
    try {
        console.log('📦 Loading inventory...');
        const response = await apiCall('inventory.php');
        const tbody = document.querySelector('#inventoryTable tbody');
        tbody.innerHTML = '';

        const items = Array.isArray(response) ? response : (response.data || []);
        console.log('📦 Inventory items:', items);

        if (items.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 20px;">No inventory items yet. Click "Add Item" to create one.</td></tr>';
            return;
        }

        items.forEach(item => {
            const row = document.createElement('tr');
            const actions = `
                <button onclick="editInventoryItem(${item.id})" class="btn btn-sm btn-outline">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="deleteInventoryItem(${item.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> Delete
                </button>
            `;
            
            row.innerHTML = `
                <td>${item.naam}</td>
                <td>${item.aantal}</td>
                <td>${item.locatie || '-'}</td>
                <td>${item.keuringsdatum || '-'}</td>
                <td>${item.beschrijving || '-'}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load inventory:', error);
        showToast('Failed to load inventory: ' + error.message, 'error');
    }
}

function showAddInventoryModal() {
    document.getElementById('inventoryModalTitle').textContent = 'Add Item';
    document.getElementById('inventoryForm').reset();
    document.getElementById('inventoryId').value = '';
    document.getElementById('inventoryModal').style.display = 'block';
}

async function editInventoryItem(id) {
    try {
        const response = await apiCall('inventory.php');
        const item = response.data?.find(i => i.id === id);
        if (item) {
            document.getElementById('inventoryModalTitle').textContent = 'Edit Item';
            document.getElementById('inventoryId').value = item.id;
            document.getElementById('inventoryName').value = item.naam;
            document.getElementById('inventoryQuantity').value = item.aantal;
            document.getElementById('inventoryLocation').value = item.locatie || '';
            document.getElementById('inventoryInspectionDate').value = item.keuringsdatum || '';
            document.getElementById('inventoryDescription').value = item.beschrijving || '';
            document.getElementById('inventoryModal').style.display = 'block';
        }
    } catch (error) {
        showToast('Failed to load item', 'error');
    }
}

async function deleteInventoryItem(id) {
    if (confirm('Delete this item?')) {
        try {
            await apiCall('inventory.php', {
                method: 'DELETE',
                body: JSON.stringify({ id })
            });
            showToast('Item deleted', 'success');
            loadInventory();
            loadDashboardData();
        } catch (error) {
            showToast('Failed to delete', 'error');
        }
    }
}

// ==================== ORDERS ====================
async function loadOrders(searchQuery = '', statusFilter = '') {
    try {
        let url = 'orders.php';
        const params = [];
        if (searchQuery) params.push(`search=${encodeURIComponent(searchQuery)}`);
        if (statusFilter) params.push(`status=${encodeURIComponent(statusFilter)}`);
        if (params.length) url += '?' + params.join('&');

        const response = await apiCall(url);
        const tbody = document.querySelector('#ordersTable tbody');
        tbody.innerHTML = '';

        response.data?.forEach(order => {
            const row = document.createElement('tr');
            const statusClass = `status-${order.status}`;
            const statusText = order.status.charAt(0).toUpperCase() + order.status.slice(1);

            let actions = `
                <button onclick="editOrder(${order.id})" class="btn btn-sm btn-outline">
                    <i class="fas fa-edit"></i> Edit
                </button>
            `;
            if (isAdmin()) {
                actions += `<button onclick="deleteOrder(${order.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> Delete</button>`;
            }

            row.innerHTML = `
                <td>${order.leerlingnr}</td>
                <td>${order.naam}</td>
                <td>${order.artikel}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>${order.datum}</td>
                <td>${order.opmerkingen || '-'}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        showToast('Failed to load orders', 'error');
    }
}

function showAddOrderModal() {
    document.getElementById('orderModalTitle').textContent = 'Add Order';
    document.getElementById('orderForm').reset();
    document.getElementById('orderId').value = '';
    document.getElementById('orderDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('orderStatus').value = 'pending';
    document.getElementById('orderStatusGroup').style.display = isAdmin() ? 'block' : 'none';
    document.getElementById('orderStudentNumber').value = currentUser.username;
    loadInventoryDropdown('orderArticle');
    document.getElementById('orderModal').style.display = 'block';
}

async function editOrder(id) {
    try {
        const response = await apiCall('orders.php');
        const order = response.data?.find(o => o.id === id);
        if (order) {
            document.getElementById('orderModalTitle').textContent = 'Edit Order';
            document.getElementById('orderId').value = order.id;
            document.getElementById('orderStudentNumber').value = order.leerlingnr;
            document.getElementById('orderName').value = order.naam;
            document.getElementById('orderArticle').value = order.artikel;
            document.getElementById('orderStatus').value = order.status;
            document.getElementById('orderDate').value = order.datum;
            document.getElementById('orderComments').value = order.opmerkingen || '';
            document.getElementById('orderModal').style.display = 'block';
        }
    } catch (error) {
        showToast('Failed to load order', 'error');
    }
}

async function deleteOrder(id) {
    if (confirm('Delete this order?')) {
        try {
            await apiCall('orders.php', {
                method: 'DELETE',
                body: JSON.stringify({ id })
            });
            showToast('Order deleted', 'success');
            loadOrders();
            loadDashboardData();
        } catch (error) {
            showToast('Failed to delete', 'error');
        }
    }
}

// ==================== RETURNS ====================
async function loadReturns(searchQuery = '', conditionFilter = '') {
    try {
        let url = 'returns.php';
        const params = [];
        if (searchQuery) params.push(`search=${encodeURIComponent(searchQuery)}`);
        if (conditionFilter) params.push(`conditie=${encodeURIComponent(conditionFilter)}`);
        if (params.length) url += '?' + params.join('&');

        const response = await apiCall(url);
        const tbody = document.querySelector('#returnsTable tbody');
        tbody.innerHTML = '';

        response.data?.forEach(ret => {
            const row = document.createElement('tr');
            const condText = ret.conditie.charAt(0).toUpperCase() + ret.conditie.slice(1);

            let actions = `
                <button onclick="editReturn(${ret.id})" class="btn btn-sm btn-outline">
                    <i class="fas fa-edit"></i> Edit
                </button>
            `;
            if (isAdmin()) {
                actions += `<button onclick="deleteReturn(${ret.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> Delete</button>`;
            }

            row.innerHTML = `
                <td>${ret.artikel}</td>
                <td>${ret.leerlingnr}</td>
                <td>${ret.naam}</td>
                <td>${ret.inleverdatum}</td>
                <td>${condText}</td>
                <td>${ret.opmerkingen || '-'}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        showToast('Failed to load returns', 'error');
    }
}

function showAddReturnModal() {
    document.getElementById('returnModalTitle').textContent = 'Add Return';
    document.getElementById('returnForm').reset();
    document.getElementById('returnId').value = '';
    document.getElementById('returnDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('returnCondition').value = 'good';
    document.getElementById('returnModal').style.display = 'block';
}

async function editReturn(id) {
    try {
        const response = await apiCall('returns.php');
        const ret = response.data?.find(r => r.id === id);
        if (ret) {
            document.getElementById('returnModalTitle').textContent = 'Edit Return';
            document.getElementById('returnId').value = ret.id;
            document.getElementById('returnArticle').value = ret.artikel;
            document.getElementById('returnStudentNumber').value = ret.leerlingnr;
            document.getElementById('returnName').value = ret.naam;
            document.getElementById('returnDate').value = ret.inleverdatum;
            document.getElementById('returnCondition').value = ret.conditie;
            document.getElementById('returnComments').value = ret.opmerkingen || '';
            document.getElementById('returnModal').style.display = 'block';
        }
    } catch (error) {
        showToast('Failed to load return', 'error');
    }
}

async function deleteReturn(id) {
    if (confirm('Delete this return?')) {
        try {
            await apiCall('returns.php', {
                method: 'DELETE',
                body: JSON.stringify({ id })
            });
            showToast('Return deleted', 'success');
            loadReturns();
            loadDashboardData();
        } catch (error) {
            showToast('Failed to delete', 'error');
        }
    }
}

// ==================== USERS (ADMIN ONLY) ====================
let allUsers = [];

function createUsersPage() {
    const page = document.createElement('div');
    page.id = 'usersPage';
    page.className = 'page';
    page.innerHTML = `
        <div class="page-header">
            <h2>Users</h2>
        </div>
        <div class="page-content">
            <input type="text" id="usersSearch" placeholder="Search users..." class="form-control" style="margin-bottom: 1.5rem;">
            <table id="usersTable" class="data-table">
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
    `;
    document.querySelector('.main-content').appendChild(page);
    document.getElementById('usersSearch').addEventListener('input', debounce(filterUsers, 300));
}

async function loadUsers() {
    try {
        const response = await apiCall('users.php');
        allUsers = response.data || [];
        displayUsers(allUsers);
    } catch (error) {
        showToast('Failed to load users', 'error');
    }
}

function filterUsers() {
    const term = document.getElementById('usersSearch').value.toLowerCase();
    const filtered = allUsers.filter(u => 
        u.username.toLowerCase().includes(term) || 
        u.role.toLowerCase().includes(term)
    );
    displayUsers(filtered);
}

function displayUsers(users) {
    const tbody = document.querySelector('#usersTable tbody');
    tbody.innerHTML = '';

    users.forEach(user => {
        const row = document.createElement('tr');
        const roleClass = user.role === 'admin' ? 'status-approved' : 'status-pending';

        row.innerHTML = `
            <td>${user.username}</td>
            <td><span class="status-badge ${roleClass}">${user.role}</span></td>
            <td>
                <select onchange="changeUserRole(${user.id}, this.value)" style="padding: 0.5rem; margin-right: 0.5rem;">
                    <option value="user" ${user.role === 'user' ? 'selected' : ''}>User</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                </select>
                <button onclick="deleteUser(${user.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function changeUserRole(userId, newRole) {
    try {
        await apiCall('users.php', {
            method: 'PUT',
            body: JSON.stringify({ id: userId, role: newRole })
        });
        showToast('User role updated', 'success');
        loadUsers();
    } catch (error) {
        showToast('Failed to update role', 'error');
    }
}

async function deleteUser(userId) {
    if (confirm('Delete this user?')) {
        try {
            await apiCall('users.php', {
                method: 'DELETE',
                body: JSON.stringify({ id: userId })
            });
            showToast('User deleted', 'success');
            loadUsers();
        } catch (error) {
            showToast('Failed to delete', 'error');
        }
    }
}

// ==================== FORM HANDLERS ====================
async function handleInventoryForm(event) {
    event.preventDefault();
    console.log('📝 Inventory form submitted');
    
    const formData = {
        naam: document.getElementById('inventoryName').value,
        aantal: parseInt(document.getElementById('inventoryQuantity').value),
        locatie: document.getElementById('inventoryLocation').value,
        keuringsdatum: document.getElementById('inventoryInspectionDate').value,
        beschrijving: document.getElementById('inventoryDescription').value
    };
    const id = document.getElementById('inventoryId').value;

    try {
        if (id) {
            await apiCall('inventory.php', {
                method: 'PUT',
                body: JSON.stringify({ ...formData, id: parseInt(id) })
            });
        } else {
            await apiCall('inventory.php', {
                method: 'POST',
                body: JSON.stringify(formData)
            });
        }
        showToast('Saved successfully', 'success');
        closeModal('inventoryModal');
        loadInventory();
        loadDashboardData();
    } catch (error) {
        showToast('Failed to save: ' + error.message, 'error');
    }
}

async function handleOrderForm(event) {
    event.preventDefault();
    console.log('📝 Order form submitted');
    
    const formData = {
        leerlingnr: document.getElementById('orderStudentNumber').value,
        naam: document.getElementById('orderName').value,
        artikel: document.getElementById('orderArticle').value,
        status: document.getElementById('orderStatus').value,
        datum: document.getElementById('orderDate').value,
        opmerkingen: document.getElementById('orderComments').value
    };
    const id = document.getElementById('orderId').value;

    try {
        if (id) {
            await apiCall('orders.php', {
                method: 'PUT',
                body: JSON.stringify({ ...formData, id: parseInt(id) })
            });
        } else {
            await apiCall('orders.php', {
                method: 'POST',
                body: JSON.stringify(formData)
            });
        }
        showToast('Saved successfully', 'success');
        closeModal('orderModal');
        loadOrders();
        loadDashboardData();
    } catch (error) {
        showToast('Failed to save: ' + error.message, 'error');
    }
}

async function handleReturnForm(event) {
    event.preventDefault();
    console.log('📝 Return form submitted');
    
    const formData = {
        artikel: document.getElementById('returnArticle').value,
        leerlingnr: document.getElementById('returnStudentNumber').value,
        naam: document.getElementById('returnName').value,
        inleverdatum: document.getElementById('returnDate').value,
        conditie: document.getElementById('returnCondition').value,
        opmerkingen: document.getElementById('returnComments').value
    };
    const id = document.getElementById('returnId').value;

    try {
        if (id) {
            await apiCall('returns.php', {
                method: 'PUT',
                body: JSON.stringify({ ...formData, id: parseInt(id) })
            });
        } else {
            await apiCall('returns.php', {
                method: 'POST',
                body: JSON.stringify(formData)
            });
        }
        showToast('Saved successfully', 'success');
        closeModal('returnModal');
        loadReturns();
        loadDashboardData();
    } catch (error) {
        showToast('Failed to save: ' + error.message, 'error');
    }
}

// ==================== UTILITIES ====================
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    setStoredValue(CONFIG.STORAGE_KEYS.THEME, currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    document.querySelectorAll('#dashboardThemeToggle i').forEach(icon => {
        icon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    });
}

function initTheme() {
    currentTheme = getStoredValue(CONFIG.STORAGE_KEYS.THEME, 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleAuthForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'flex';
        registerForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'flex';
    }
    clearAuthErrors();
}

function initOrderSearch() {
    const searchInput = document.getElementById('orderSearch');
    const statusFilter = document.getElementById('orderStatusFilter');

    if (searchInput) {
        searchInput.addEventListener('input', debounce(() => {
            loadOrders(searchInput.value, statusFilter?.value || '');
        }, 300));
    }
    if (statusFilter) {
        statusFilter.addEventListener('change', () => {
            loadOrders(searchInput?.value || '', statusFilter.value);
        });
    }
}

function initReturnSearch() {
    const searchInput = document.getElementById('returnSearch');
    const conditionFilter = document.getElementById('returnConditionFilter');

    if (searchInput) {
        searchInput.addEventListener('input', debounce(() => {
            loadReturns(searchInput.value, conditionFilter?.value || '');
        }, 300));
    }
    if (conditionFilter) {
        conditionFilter.addEventListener('change', () => {
            loadReturns(searchInput?.value || '', conditionFilter.value);
        });
    }
}

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing application...');
    
    initTheme();

    if (!checkAuth()) {
        console.log('❌ Not authenticated, showing login screen');
        document.getElementById('loginScreen').style.display = 'flex';
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            console.log('📤 Login form submitted');
            await login(
                document.getElementById('username').value,
                document.getElementById('password').value
            );
        });
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            console.log('📤 Register form submitted');
            await register(
                document.getElementById('regUsername').value,
                document.getElementById('regPassword').value,
                document.getElementById('regConfirmPassword').value
            );
        });
    }

    // Form handlers
    const inventoryForm = document.getElementById('inventoryForm');
    if (inventoryForm) inventoryForm.addEventListener('submit', handleInventoryForm);
    
    const orderForm = document.getElementById('orderForm');
    if (orderForm) orderForm.addEventListener('submit', handleOrderForm);
    
    const returnForm = document.getElementById('returnForm');
    if (returnForm) returnForm.addEventListener('submit', handleReturnForm);

    // Modal click outside to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Escape key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });
    
    console.log('✅ Application initialized');
});

// Make functions globally available
window.showPage = showPage;
window.refreshCurrentPage = refreshCurrentPage;
window.showAddInventoryModal = showAddInventoryModal;
window.showAddOrderModal = showAddOrderModal;
window.showAddReturnModal = showAddReturnModal;
window.editInventoryItem = editInventoryItem;
window.editOrder = editOrder;
window.editReturn = editReturn;
window.deleteInventoryItem = deleteInventoryItem;
window.deleteOrder = deleteOrder;
window.deleteReturn = deleteReturn;
window.closeModal = closeModal;
window.toggleTheme = toggleTheme;
window.toggleAuthForm = toggleAuthForm;
window.logout = logout;
window.loadUsers = loadUsers;
window.changeUserRole = changeUserRole;
window.deleteUser = deleteUser;
window.filterUsers = filterUsers;