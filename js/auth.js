// js/auth.js
// Depends on: config.js, utils.js, navigation.js, dashboard.js

// Declare functions first
async function login(username, password) {
    console.log("DEBUG(auth.js): login() called for username:", username);
    try {
        const response = await window.apiCall('login.php', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
        
        if (response.success) {
            window.setStoredValue(window.CONFIG.STORAGE_KEYS.TOKEN, response.data.token);
            window.setStoredValue(window.CONFIG.STORAGE_KEYS.USER, response.data.user);
            window.currentUser = response.data.user; // Update global currentUser
            console.log("DEBUG(auth.js): currentUser SET after successful login:", window.currentUser);
            
            window.showDashboard(); // From dashboard.js
            window.showToast('loginSuccessful', 'success');
            clearAuthErrors(); // Internal call
        }
    } catch (error) {
        console.error("DEBUG(auth.js): Login failed:", error);
        window.showToast(error.message, 'error');
        document.getElementById('loginError').textContent = error.message;
        document.getElementById('loginError').classList.add('show');
    }
}

async function register(username, password, confirmPassword) {
    console.log("DEBUG(auth.js): register() called for username:", username);
    try {
        if (password !== confirmPassword) {
            throw new Error(window.getTranslatedString('passwordsDoNotMatch'));
        }

        if (!username || !password) {
            throw new Error(window.getTranslatedString('usernameAndPasswordRequired'));
        }

        console.log('DEBUG(auth.js): Sending registration to server...');
        
        const response = await window.apiCall('register.php', {
            method: 'POST',
            body: JSON.stringify({ 
                username, 
                password, 
                confirmPassword, 
                role: 'user' 
            })
        });

        console.log('DEBUG(auth.js): Registration response:', response);

        if (response.success) {
            window.setStoredValue(window.CONFIG.STORAGE_KEYS.TOKEN, response.data.token);
            window.setStoredValue(window.CONFIG.STORAGE_KEYS.USER, response.data.user);
            window.currentUser = response.data.user; // Update global currentUser

            console.log('DEBUG(auth.js): currentUser SET after successful register:', window.currentUser);
            window.showDashboard(); // From dashboard.js
            window.showToast('registrationSuccessful', 'success');
            clearAuthErrors(); // Internal call
        }
    } catch (error) {
        console.error('DEBUG(auth.js): Registration failed:', error);
        window.showToast(error.message, 'error');
        document.getElementById('registerError').textContent = error.message;
        document.getElementById('registerError').classList.add('show');
    }
}

function logout() {
    console.log("DEBUG(auth.js): logout() called.");
    window.localStorage.removeItem(window.CONFIG.STORAGE_KEYS.TOKEN);
    window.localStorage.removeItem(window.CONFIG.STORAGE_KEYS.USER);
    window.currentUser = null; // Clear global currentUser
    console.log("DEBUG(auth.js): currentUser CLEARED after logout:", window.currentUser);
    
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('registerForm').style.display = 'none';
    clearAuthErrors(); // Internal call
}

function checkAuth() {
    const token = window.getStoredValue(window.CONFIG.STORAGE_KEYS.TOKEN);
    const user = window.getStoredValue(window.CONFIG.STORAGE_KEYS.USER);
    
    console.log('DEBUG(auth.js): checkAuth() called. Token found:', !!token, 'User in localStorage:', user);
    
    if (token && user) {
        window.currentUser = user; // Set global currentUser from localStorage
        console.log("DEBUG(auth.js): currentUser SET from checkAuth (localStorage):", window.currentUser);
        window.showDashboard(); // From dashboard.js
        return true;
    }
    
    console.log("DEBUG(auth.js): checkAuth() completed. User NOT authenticated from localStorage.");
    return false;
}

function clearAuthErrors() {
    console.log("DEBUG(auth.js): clearAuthErrors() called.");
    document.getElementById('loginError').classList.remove('show');
    document.getElementById('registerError').classList.remove('show');
}

function toggleAuthForm() {
    console.log("DEBUG(auth.js): toggleAuthForm() called.");
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'flex';
        registerForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'flex';
    }
    clearAuthErrors(); // Internal call
}

// --- EXPOSE GLOBALLY AT THE VERY END OF THE FILE ---
window.login = login;
window.register = register; // Ensure this is present and correct
window.logout = logout;
window.checkAuth = checkAuth;
window.clearAuthErrors = clearAuthErrors; // This is also called internally, so expose is good
window.toggleAuthForm = toggleAuthForm;
