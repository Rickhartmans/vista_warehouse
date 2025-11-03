// js/app.js
// Depends on: ALL other modules, must be loaded LAST

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing application...');
    
    window.initTheme(); // From navigation.js

    // 1. Set up initial language for static elements
    const languageSelector = document.getElementById('languageSelector');
    let initialLang = 'en';
    if (languageSelector) {
        const savedLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || navigator.language.split('-')[0] || 'en';
        if (window.translations[savedLang]) {
            languageSelector.value = savedLang;
        } else {
            languageSelector.value = 'en';
        }
        initialLang = languageSelector.value;
    }
    window.applyStaticTranslations(initialLang); // Apply static translations immediately

    // 2. Perform authentication check
    console.log("APP: Calling checkAuth()...");
    if (window.checkAuth()) { // From auth.js - This will call showDashboard() if authenticated
        console.log("APP: User authenticated. Dashboard should be showing.");
        // If authenticated, showDashboard has been called.
        // We now ensure all dynamic content is translated for the current state.
        window.applyDynamicContentTranslations(); 
    } else {
        console.log('APP: Not authenticated. Showing login screen.');
        document.getElementById('loginScreen').style.display = 'flex';
        // If not authenticated, no dynamic content needs to be loaded yet.
    }

    // 3. Attach event listeners (these remain the same)
    document.getElementById('loginForm')?.addEventListener('submit', async function(event) {
        event.preventDefault();
        await window.login( // From auth.js
            document.getElementById('username').value,
            document.getElementById('password').value
        );
    });

    document.getElementById('registerForm')?.addEventListener('submit', async function(event) {
        event.preventDefault();
        await window.register( // From auth.js
            document.getElementById('regUsername').value,
            document.getElementById('regPassword').value,
            document.getElementById('regConfirmPassword').value
        );
    });

    document.getElementById('inventoryForm')?.addEventListener('submit', window.handleInventoryForm); // From forms.js
    document.getElementById('orderForm')?.addEventListener('submit', window.handleOrderForm);       // From forms.js
    document.getElementById('returnForm')?.addEventListener('submit', window.handleReturnForm);     // From forms.js

    // Language selector change listener (this remains the same)
    if (languageSelector) {
        languageSelector.addEventListener('change', (event) => {
            const newLang = event.target.value;
            window.setLanguage(newLang); // setLanguage will now handle saving and dynamic updates
        });
    }

    // Modal click outside to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                window.closeModal(modal.id); // From utils.js
            }
        });
    });

    // Escape key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                window.closeModal(modal.id); // From utils.js
            });
        }
    });

    // Initialize search filters
    window.initOrderSearch(); // From orders.js
    window.initReturnSearch(); // From returns.js
    
    console.log('✅ Application initialized');
});
