// js/inventory.js
// Depends on: config.js, utils.js, language.js, dashboard.js (for loadDashboardData)

async function loadInventory() {
    try {
        console.log('📦 Loading inventory...');
        const response = await window.apiCall('inventory.php');
        const tbody = document.querySelector('#inventoryTable tbody');
        tbody.innerHTML = '';

        const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

        const items = Array.isArray(response) ? response : (response.data || []);
        console.log('📦 Inventory items:', items);

        if (items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 20px;">${window.getTranslatedString('noInventoryItems', currentLang)}</td></tr>`;
            return;
        }

items.forEach(item => {
    const row = document.createElement('tr');
    
    // ✅ Only show actions for admins
    let actions = '';
    if (window.isAdmin()) {
        actions = `
            <button onclick="window.editInventoryItem(${item.id})" class="btn btn-sm btn-outline">
                <i class="fas fa-edit"></i> ${window.getTranslatedString('editText', currentLang)}
            </button>
            <button onclick="window.deleteInventoryItem(${item.id})" class="btn btn-sm btn-danger">
                <i class="fas fa-trash"></i> ${window.getTranslatedString('deleteText', currentLang)}
            </button>
        `;
    }
    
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
        window.showToast('failedToLoadInventory', 'error');
    }
}

function showAddInventoryModal() {
    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
    document.getElementById('inventoryModalTitle').textContent = window.getTranslatedString('addItemModalTitle', currentLang);
    document.getElementById('inventoryForm').reset();
    document.getElementById('inventoryId').value = '';
    document.getElementById('inventoryModal').style.display = 'block';
}

async function editInventoryItem(id) {
    try {
        const response = await window.apiCall('inventory.php');
        const item = response.data?.find(i => i.id === id);
        if (item) {
            const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
            document.getElementById('inventoryModalTitle').textContent = window.getTranslatedString('editItemModalTitle', currentLang); // Assuming 'editItemModalTitle' is a translation key
            document.getElementById('inventoryId').value = item.id;
            document.getElementById('inventoryName').value = item.naam;
            document.getElementById('inventoryQuantity').value = item.aantal;
            document.getElementById('inventoryLocation').value = item.locatie || '';
            document.getElementById('inventoryInspectionDate').value = item.keuringsdatum || '';
            document.getElementById('inventoryDescription').value = item.beschrijving || '';
            document.getElementById('inventoryModal').style.display = 'block';
        }
    } catch (error) {
        window.showToast('failedToLoadItem', 'error');
    }
}

async function deleteInventoryItem(id) {
    if (confirm(window.getTranslatedString('confirmDeleteItem', window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en'))) { // Assuming 'confirmDeleteItem' key exists
        try {
            await window.apiCall('inventory.php', {
                method: 'DELETE',
                body: JSON.stringify({ id })
            });
            window.showToast('itemDeleted', 'success');
            loadInventory();
            window.loadDashboardData(); // From dashboard.js
        } catch (error) {
            window.showToast('failedToDelete', 'error');
        }
    }
}

async function loadInventoryDropdown(selectElementId, selectedValue = '') {
    try {
        const response = await window.apiCall('inventory.php');
        const selectElement = document.getElementById(selectElementId);
        const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

        selectElement.innerHTML = `<option value="">${window.getTranslatedString('selectArticle', currentLang)}</option>`;

        const items = Array.isArray(response) ? response : (response.data || []);

        items.forEach(item => {
            const option = document.createElement('option');
            option.value = item.naam;
            option.textContent = item.naam;
            if (item.naam === selectedValue) {
                option.selected = true;
            }
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error('Failed to load inventory for dropdown:', error);
        window.showToast('failedToLoadArticlesForDropdown', 'error');
    }
}


// Expose globally
window.loadInventory = loadInventory;
window.showAddInventoryModal = showAddInventoryModal;
window.editInventoryItem = editInventoryItem;
window.deleteInventoryItem = deleteInventoryItem;
window.loadInventoryDropdown = loadInventoryDropdown;
// handleInventoryForm is moved to forms.js
