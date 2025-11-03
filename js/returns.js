// js/returns.js
// Depends on: config.js, utils.js, language.js, dashboard.js (for loadDashboardData), inventory.js (for loadInventoryDropdown)

async function loadReturns(searchQuery = '', conditionFilter = '') {
    try {
        let url = 'returns.php';
        const params = [];
        if (searchQuery) params.push(`search=${encodeURIComponent(searchQuery)}`);
        if (conditionFilter) params.push(`conditie=${encodeURIComponent(conditionFilter)}`);
        if (params.length) url += '?' + params.join('&');

        const response = await window.apiCall(url);
        const tbody = document.querySelector('#returnsTable tbody');
        tbody.innerHTML = '';

        const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';

        if (!response.data || response.data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 20px;">${window.getTranslatedString('noReturnsYet', currentLang)}</td></tr>`;
            return;
        }

        response.data?.forEach(ret => {
            const row = document.createElement('tr');
            const translatedConditionText = window.getTranslatedString(`${ret.conditie}Condition`, currentLang);

            let actions = `
                <button onclick="window.editReturn(${ret.id})" class="btn btn-sm btn-outline">
                    <i class="fas fa-edit"></i> ${window.getTranslatedString('editText', currentLang)}
                </button>
            `;
            if (window.isAdmin()) {
                actions += `<button onclick="window.deleteReturn(${ret.id})" class="btn btn-sm btn-danger">
                    <i class="fas fa-trash"></i> ${window.getTranslatedString('deleteText', currentLang)}</button>`;
            }

            row.innerHTML = `
                <td>${ret.artikel}</td>
                <td>${ret.leerlingnr}</td>
                <td>${ret.naam}</td>
                <td>${ret.inleverdatum}</td>
                <td>${translatedConditionText}</td>
                <td>${ret.opmerkingen || '-'}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        window.showToast('failedToLoadReturns', 'error');
    }
}

function showAddReturnModal() {
    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
    document.getElementById('returnModalTitle').textContent = window.getTranslatedString('addReturnModalTitle', currentLang);
    document.getElementById('returnForm').reset();
    document.getElementById('returnId').value = '';
    document.getElementById('returnDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('returnCondition').value = 'good';
    
    window.loadInventoryDropdown('returnArticle'); // From inventory.js
    
    document.getElementById('returnModal').style.display = 'block';
}

async function editReturn(id) {
    try {
        const response = await window.apiCall('returns.php');
        const ret = response.data?.find(r => r.id === id);
        if (ret) {
            const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
            document.getElementById('returnModalTitle').textContent = window.getTranslatedString('editReturnModalTitle', currentLang);
            document.getElementById('returnId').value = ret.id;
            await window.loadInventoryDropdown('returnArticle', ret.artikel); // From inventory.js
            document.getElementById('returnStudentNumber').value = ret.leerlingnr;
            document.getElementById('returnName').value = ret.naam;
            document.getElementById('returnDate').value = ret.inleverdatum;
            document.getElementById('returnCondition').value = ret.conditie;
            document.getElementById('returnComments').value = ret.opmerkingen || '';
            document.getElementById('returnModal').style.display = 'block';
        }
    } catch (error) {
        window.showToast('failedToLoadReturn', 'error');
    }
}

async function deleteReturn(id) {
    if (confirm(window.getTranslatedString('confirmDeleteReturn', window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en'))) { // Assuming 'confirmDeleteReturn' key exists
        try {
            await window.apiCall('returns.php', {
                method: 'DELETE',
                body: JSON.stringify({ id })
            });
            window.showToast('returnDeleted', 'success');
            loadReturns();
            window.loadDashboardData(); // From dashboard.js
        } catch (error) {
            window.showToast('failedToDelete', 'error');
        }
    }
}

function initReturnSearch() {
    const searchInput = document.getElementById('returnSearch');
    const conditionFilter = document.getElementById('returnConditionFilter');

    if (searchInput) {
        searchInput.addEventListener('input', window.debounce(() => {
            loadReturns(searchInput.value, conditionFilter?.value || '');
        }, 300));
    }
    if (conditionFilter) {
        conditionFilter.addEventListener('change', () => {
            loadReturns(searchInput?.value || '', conditionFilter.value);
        });
    }
}

// Expose globally
window.loadReturns = loadReturns;
window.showAddReturnModal = showAddReturnModal;
window.editReturn = editReturn;
window.deleteReturn = deleteReturn;
window.initReturnSearch = initReturnSearch;
// handleReturnForm is moved to forms.js
