// js/orders.js
// Depends on: config.js, utils.js, language.js, dashboard.js (for loadDashboardData), inventory.js (for loadInventoryDropdown)

async function loadOrders(searchQuery = '', statusFilter = '') {
    try {
        let url = 'orders.php';
        const params = [];
        if (searchQuery) params.push(`search=${encodeURIComponent(searchQuery)}`);
        if (statusFilter) params.push(`status=${encodeURIComponent(statusFilter)}`);
        if (params.length) url += '?' + params.join('&');

        const response = await window.apiCall(url);
        const tbody = document.querySelector('#ordersTable tbody');
        tbody.innerHTML = '';

        const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

        if (!response.data || response.data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 20px;">${window.getTranslatedString('noOrdersYet', currentLang)}</td></tr>`;
            return;
        }

        response.data?.forEach(order => {
            const row = document.createElement('tr');
            const translatedStatusText = window.getTranslatedString(`${order.status}Status`, currentLang);
            const statusClass = `status-${order.status}`;

            let actions = `
                <button onclick="window.editOrder(${order.id})" class="btn btn-sm btn-outline">
                    <i class="fas fa-edit"></i> ${window.getTranslatedString('editText', currentLang)}
                </button>
            `;
            if (window.isAdmin()) {
                actions += `<button onclick="window.deleteOrder(${order.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> ${window.getTranslatedString('deleteText', currentLang)}</button>`;
            }

            row.innerHTML = `
                <td>${order.leerlingnr}</td>
                <td>${order.naam}</td>
                <td>${order.artikel}</td>
                <td><span class="status-badge ${statusClass}">${translatedStatusText}</span></td>
                <td>${order.datum}</td>
                <td>${order.opmerkingen || '-'}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        window.showToast('failedToLoadOrders', 'error');
    }
}

function showAddOrderModal() {
    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
    document.getElementById('orderModalTitle').textContent = window.getTranslatedString('addOrderModalTitle', currentLang);
    document.getElementById('orderForm').reset();
    document.getElementById('orderId').value = '';
    document.getElementById('orderDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('orderStatus').value = 'pending';
    document.getElementById('orderStatusGroup').style.display = window.isAdmin() ? 'block' : 'none';
    document.getElementById('orderStudentNumber').value = window.currentUser.username;
    document.getElementById('orderName').value = window.currentUser.username; // Pre-fill name as well
    
    window.loadInventoryDropdown('orderArticle'); // From inventory.js
    
    document.getElementById('orderModal').style.display = 'block';
}

async function editOrder(id) {
    try {
        const response = await window.apiCall('orders.php');
        const order = response.data?.find(o => o.id === id);
        if (order) {
            const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
            document.getElementById('orderModalTitle').textContent = window.getTranslatedString('editOrderModalTitle', currentLang);
            document.getElementById('orderId').value = order.id;
            document.getElementById('orderStudentNumber').value = order.leerlingnr;
            document.getElementById('orderName').value = order.naam;
            await window.loadInventoryDropdown('orderArticle', order.artikel); // From inventory.js
            document.getElementById('orderStatus').value = order.status;
            document.getElementById('orderDate').value = order.datum;
            document.getElementById('orderComments').value = order.opmerkingen || '';
            document.getElementById('orderModal').style.display = 'block';
        }
    } catch (error) {
        window.showToast('failedToLoadOrder', 'error');
    }
}

async function deleteOrder(id) {
    if (confirm(window.getTranslatedString('confirmDeleteOrder', window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en'))) { // Assuming 'confirmDeleteOrder' key exists
        try {
            await window.apiCall('orders.php', {
                method: 'DELETE',
                body: JSON.stringify({ id })
            });
            window.showToast('orderDeleted', 'success');
            loadOrders();
            window.loadDashboardData(); // From dashboard.js
        } catch (error) {
            window.showToast('failedToDelete', 'error');
        }
    }
}

function initOrderSearch() {
    const searchInput = document.getElementById('orderSearch');
    const statusFilter = document.getElementById('orderStatusFilter');

    if (searchInput) {
        searchInput.addEventListener('input', window.debounce(() => {
            loadOrders(searchInput.value, statusFilter?.value || '');
        }, 300));
    }
    if (statusFilter) {
        statusFilter.addEventListener('change', () => {
            loadOrders(searchInput?.value || '', statusFilter.value);
        });
    }
}

// Expose globally
window.loadOrders = loadOrders;
window.showAddOrderModal = showAddOrderModal;
window.editOrder = editOrder;
window.deleteOrder = deleteOrder;
window.initOrderSearch = initOrderSearch;
// handleOrderForm is moved to forms.js
