// js/forms.js
// Depends on: config.js, utils.js, language.js, inventory.js, orders.js, returns.js, dashboard.js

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
            await window.apiCall('inventory.php', {
                method: 'PUT',
                body: JSON.stringify({ ...formData, id: parseInt(id) })
            });
        } else {
            await window.apiCall('inventory.php', {
                method: 'POST',
                body: JSON.stringify(formData)
            });
        }
        window.showToast('savedSuccessfully', 'success'); // Assuming 'savedSuccessfully' translation key exists
        window.closeModal('inventoryModal');
        window.loadInventory(); // From inventory.js
        window.loadDashboardData(); // From dashboard.js
    } catch (error) {
        window.showToast('failedToSave', 'error');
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
            await window.apiCall('orders.php', {
                method: 'PUT',
                body: JSON.stringify({ ...formData, id: parseInt(id) })
            });
        } else {
            await window.apiCall('orders.php', {
                method: 'POST',
                body: JSON.stringify(formData)
            });
        }
        window.showToast('savedSuccessfully', 'success'); // Assuming 'savedSuccessfully' translation key exists
        window.closeModal('orderModal');
        window.loadOrders(); // From orders.js
        window.loadDashboardData(); // From dashboard.js
    } catch (error) {
        window.showToast('failedToSave', 'error');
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
            await window.apiCall('returns.php', {
                method: 'PUT',
                body: JSON.stringify({ ...formData, id: parseInt(id) })
            });
        } else {
            await window.apiCall('returns.php', {
                method: 'POST',
                body: JSON.stringify(formData)
            });
        }
        window.showToast('savedSuccessfully', 'success'); // Assuming 'savedSuccessfully' translation key exists
        window.closeModal('returnModal');
        window.loadReturns(); // From returns.js
        window.loadDashboardData(); // From dashboard.js
    } catch (error) {
        window.showToast('failedToSave', 'error');
    }
}

// Expose globally
window.handleInventoryForm = handleInventoryForm;
window.handleOrderForm = handleOrderForm;
window.handleReturnForm = handleReturnForm;
