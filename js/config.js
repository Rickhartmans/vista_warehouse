// js/config.js
const CONFIG = {
    API_BASE_URL: 'http://localhost:8000/api',
    STORAGE_KEYS: {
        TOKEN: 'vista_token',
        USER: 'vista_user',
        THEME: 'vista_theme',
        LANGUAGE: 'selectedLanguage'
    }
};

// Expose globally
window.CONFIG = CONFIG;
