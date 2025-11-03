// js/users.js
// Depends on: config.js, utils.js, language.js

let allUsers = []; // Stores all users for filtering

async function loadUsers() {
    try {
        const response = await window.apiCall('users.php');
        allUsers = response.data || [];
        displayUsers(allUsers);
    } catch (error) {
        window.showToast('failedToLoadUsers', 'error');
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
    
    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

    if (users.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align: center; padding: 20px;">${window.getTranslatedString('noUsersYet', currentLang)}</td></tr>`;
        return;
    }

    users.forEach(user => {
        const row = document.createElement('tr');
        const roleClass = user.role === 'admin' ? 'status-approved' : 'status-pending';

        row.innerHTML = `
            <td>${user.username}</td>
            <td><span class="status-badge ${roleClass}">${window.getTranslatedString(`${user.role}Role`, currentLang)}</span></td>
            <td>
                <select onchange="window.changeUserRole(${user.id}, this.value)" style="padding: 0.5rem; margin-right: 0.5rem;">
                    <option value="user" ${user.role === 'user' ? 'selected' : ''}>${window.getTranslatedString('userRole', currentLang)}</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>${window.getTranslatedString('adminRole', currentLang)}</option>
                </select>
                <button onclick="window.deleteUser(${user.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> ${window.getTranslatedString('deleteText', currentLang)}
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function changeUserRole(userId, newRole) {
    try {
        await window.apiCall('users.php', {
            method: 'PUT',
            body: JSON.stringify({ id: userId, role: newRole })
        });
        window.showToast('userRoleUpdated', 'success');
        loadUsers();
    } catch (error) {
        window.showToast('failedToUpdateRole', 'error');
    }
}

async function deleteUser(userId) {
    if (confirm(window.getTranslatedString('confirmDeleteUser', window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en'))) { // Assuming 'confirmDeleteUser' key exists
        try {
            await window.apiCall('users.php', {
                method: 'DELETE',
                body: JSON.stringify({ id: userId })
            });
            window.showToast('userDeleted', 'success');
            loadUsers();
        } catch (error) {
            window.showToast('failedToDelete', 'error');
        }
    }
}

// Expose globally
window.loadUsers = loadUsers;
window.filterUsers = filterUsers;
window.displayUsers = displayUsers; // Can be useful for debugging or other modules
window.changeUserRole = changeUserRole;
window.deleteUser = deleteUser;
