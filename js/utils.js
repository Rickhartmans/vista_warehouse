// js/utils.js

// Global state variables (will be updated by other modules)
let currentUser = null; 
let currentTheme = 'light'; // Stays 'light' initially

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
    console.log("DEBUG(utils.js): isAdmin() called. CurrentUser object:", window.currentUser, "Role:", window.currentUser?.role);
    const result = window.currentUser && window.currentUser.role === 'admin';
    console.log("DEBUG(utils.js): isAdmin() result:", result);
    return result;
}


function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

// Basic showToast - will be overridden by language.js for translation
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

async function apiCall(endpoint, options = {}) {
    console.log(`🔄 API Call: ${endpoint}`, options);
    showLoading();
    
    try {
        const url = `${window.CONFIG.API_BASE_URL}/${endpoint}`;
        const token = getStoredValue(window.CONFIG.STORAGE_KEYS.TOKEN);
        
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

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// Expose globally
window.currentUser = currentUser; // This is the global reference other modules use
window.currentTheme = currentTheme;
window.getStoredValue = getStoredValue;
window.setStoredValue = setStoredValue;
window.isAdmin = isAdmin;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.showToast = showToast; // Basic version, overridden by language.js
window.apiCall = apiCall;
window.closeModal = closeModal;
window.debounce = debounce;
