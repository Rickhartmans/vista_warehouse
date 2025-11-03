// js/language.js
// Depends on: utils.js (for window.CONFIG, window.showToast base)

const translations = {
    en: {
        appTitle: "Vista Warehouse Lending",
        systemName: "Warehouse Management System",
        usernameLabel: "Username",
        passwordLabel: "Password",
        loginButton: "Login",
        noAccountText: "Don't have an account?",
        registerLink: "Register",
        confirmPasswordLabel: "Confirm Password",
        registerButton: "Register",
        hasAccountText: "Already have an account?",
        loginHereLink: "Login here",
        warehouseAppTitle: "Vista College Warehouse", // CHANGED HERE
        dashboardMenuItem: "Dashboard",
        inventoryMenuItem: "Inventory",
        ordersMenuItem: "Orders",
        returnsMenuItem: "Returns",
        qrScanMenuItem: "QR Scan",
        logoutButton: "Logout",
        logoutText: "Logout",
        dashboardPageTitle: "Dashboard",
        totalItemsCard: "Total Items",
        pendingOrdersCard: "Pending Orders",
        recentReturnsCard: "Recent Returns",
        lowStockItemsCard: "Low Stock Items",
        totalUsersCard: "Total Users",
        recentActivityCard: "Recent Activity",
        inventoryPageTitle: "Inventory",
        addItemButton: "Add Item",
        nameTableHeader: "Name",
        quantityTableHeader: "Quantity",
        locationTableHeader: "Location",
        inspectionDateTableHeader: "Inspection Date",
        descriptionTableHeader: "Description",
        actionsTableHeader: "Actions",
        ordersPageTitle: "Orders",
        addOrderButton: "Add Order",
        orderSearchPlaceholder: "Search orders...",
        allStatuses: "All Statuses",
        pendingStatus: "Pending",
        approvedStatus: "Approved",
        rejectedStatus: "Rejected",
        completedStatus: "Completed",
        studentNumberTableHeader: "Student Number",
        articleTableHeader: "Article",
        statusTableHeader: "Status",
        dateTableHeader: "Date",
        commentsTableHeader: "Comments",
        returnsPageTitle: "Returns",
        addReturnButton: "Add Return",
        returnSearchPlaceholder: "Search returns...",
        allConditions: "All Conditions",
        goodCondition: "Good",
        damagedCondition: "Damaged",
        lostCondition: "Lost",
        qrScanPageTitle: "QR Code Scanner",
        qrScannerText1: "QR Scanner will be implemented here",
        qrScannerText2: "This feature will allow scanning QR codes for quick item lookup",
        addItemModalTitle: "Add Item",
        saveButton: "Save",
        cancelButton: "Cancel",
        addOrderModalTitle: "Add Order",
        addReturnModalTitle: "Add Return",
        returnDateTableHeader: "Return Date",
        conditionTableHeader: "Condition",

        // New keys for dropdowns and toasts
        selectArticle: "Select an Article",
        failedToLoadArticlesForDropdown: "Failed to load articles for dropdown.",
        editOrderModalTitle: "Edit Order",
        editReturnModalTitle: "Edit Return",

        // New keys for dynamic content and toasts
        noOrdersYet: "No orders yet. Click \"Add Order\" to create one.",
        noReturnsYet: "No returns yet. Click \"Add Return\" to create one.",
        noRecentActivity: "No recent activity to display.",
        editText: "Edit",
        deleteText: "Delete",
        orderedText: "ordered",
        returnedText: "returned",
        usersPageTitle: "Users",
        userSearchPlaceholder: "Search users...",
        roleTableHeader: "Role",
        noUsersYet: "No users yet.",
        userRole: "User",
        adminRole: "Admin",

        // Toasts
        failedToLoadItem: "Failed to load item",
        itemDeleted: "Item deleted",
        failedToDelete: "Failed to delete",
        failedToLoadOrders: "Failed to load orders",
        orderDeleted: "Order deleted",
        failedToLoadReturns: "Failed to load returns",
        returnDeleted: "Return deleted",
        userRoleUpdated: "User role updated",
        failedToUpdateRole: "Failed to update role",
        userDeleted: "User deleted",
        failedToSave: "Failed to save",
        noInventoryItems: "No inventory items yet. Click \"Add Item\" to create one.",
        orderNotFound: "Order not found or no changes made (or unauthorized).",
        returnNotFound: "Return not found or no changes made (or unauthorized).",
        youCannotChangeOwnRole: "You cannot change your own role.",
        youCannotDeleteOwnAccount: "You cannot delete your own account.",
        dashboardLoaded: "Dashboard data retrieved successfully",
        databaseError: "Database error: ",
        methodNotAllowed: "Method not allowed.",
        authenticationRequired: "Authentication required.",
        invalidOrExpiredToken: "Invalid or expired token.",
        usernameAndPasswordRequired: "Username and password are required.",
        loginSuccessful: "Login successful",
        invalidCredentials: "Invalid credentials.",
        allFieldsRequired: "All fields are required.",
        passwordsDoNotMatch: "Passwords do not match.",
        usernameAlreadyExists: "Username already exists.",
        registrationSuccessful: "Registration successful",
        registrationFailed: "Registration failed.",
        nameAndPositiveQuantityRequired: "Name and a positive quantity are required.",
        inventoryItemAdded: "Inventory item added successfully.",
        failedToAddInventory: "Failed to add inventory item.",
        idNamePositiveQuantityRequired: "ID, name and a positive quantity are required.",
        inventoryItemUpdated: "Inventory item updated successfully.",
        inventoryItemNotFound: "Inventory item not found or no changes made.",
        itemidRequired: "Item ID is required.",
        inventoryItemDeleted: "Inventory item deleted successfully.",
        studentNumberNameArticleDateRequired: "Student number, name, article, and date are required.",
        orderAdded: "Order added successfully.",
        failedToAddOrder: "Failed to add order.",
        idStudentNumberNameArticleDateRequired: "ID, student number, name, article, and date are required.",
        orderUpdated: "Order updated successfully.",
        orderIdRequired: "Order ID is required.",
        orderDeletedSuccess: "Order deleted successfully.",
        articleStudentNumberNameReturnDateRequired: "Article, student number, name, and return date are required.",
        returnAdded: "Return added successfully.",
        failedToAddReturn: "Failed to add return.",
        idArticleStudentNumberNameReturnDateRequired: "ID, article, student number, name, and return date are required.",
        returnUpdated: "Return updated successfully.",
        returnIdRequired: "Return ID is required.",
        returnDeletedSuccess: "Return deleted successfully.",
        userIdAndValidRoleRequired: "User ID and a valid role ('user' or 'admin') are required.",
            // Footer Translations
        footerAppTitle: "Vista College Warehouse",
        footerDescription: "Your efficient warehouse management system for Vista College.",
        footerAddress: "Postbus 200, 6130 AE Sittard",
        footerPhone: "+31 88 010 3300",
        footerEmail: "info@vistacollege.nl",
        footerQuickLinks: "Quick Links",
        footerLinkDocs: "Docs",
        footerLinkWebsite: "Website",
        footerLinkDiscord: "Support Discord",
        footerLinkPrivacy: "Privacy Policy",
        footerFollowUs: "Follow Us",
        footerCopyright: "&copy; 2025 Vista College Warehouse. All rights reserved.",
        footerDisclaimer: "Disclaimer",
        footerTerms: "Terms of Service",
        selectArticle: "Select an Article",
        failedToLoadArticlesForDropdown: "Failed to load articles for dropdown.",
        editItemModalTitle: "Edit Item", // Added for inventory
        editOrderModalTitle: "Edit Order",
        editReturnModalTitle: "Edit Return",
        confirmDeleteItem: "Delete this item?",
        confirmDeleteOrder: "Delete this order?",
        confirmDeleteReturn: "Delete this return?",
        confirmDeleteUser: "Delete this user?",
        savedSuccessfully: "Saved successfully",
        failedToSave: "Failed to save: ", // Adjusted to handle error.message
        failedToLoadDashboardData: "Failed to load dashboard data",
        usersMenuItem: "Users" // For dynamically added menu item
    },

    es: {
        appTitle: "Vista Préstamo de Almacén",
        systemName: "Sistema de Gestión de Almacenes",
        usernameLabel: "Usuario",
        passwordLabel: "Contraseña",
        loginButton: "Iniciar Sesión",
        noAccountText: "¿No tienes una cuenta?",
        registerLink: "Registrarse",
        confirmPasswordLabel: "Confirmar Contraseña",
        registerButton: "Registrarse",
        hasAccountText: "¿Ya tienes una cuenta?",
        loginHereLink: "Iniciar sesión aquí",
        warehouseAppTitle: "Vista College Almacén",
        dashboardMenuItem: "Panel de Control",
        inventoryMenuItem: "Inventario",
        ordersMenuItem: "Pedidos",
        returnsMenuItem: "Devoluciones",
        qrScanMenuItem: "Escáner QR",
        logoutButton: "Cerrar Sesión",
        logoutText: "Cerrar Sesión",
        dashboardPageTitle: "Panel de Control",
        totalItemsCard: "Artículos Totales",
        pendingOrdersCard: "Pedidos Pendientes",
        recentReturnsCard: "Devoluciones Recientes",
        lowStockItemsCard: "Artículos con Poco Stock",
        totalUsersCard: "Usuarios Totales",
        recentActivityCard: "Actividad Reciente",
        inventoryPageTitle: "Inventario",
        addItemButton: "Añadir Artículo",
        nameTableHeader: "Nombre",
        quantityTableHeader: "Cantidad",
        locationTableHeader: "Ubicación",
        inspectionDateTableHeader: "Fecha de Inspección",
        descriptionTableHeader: "Descripción",
        actionsTableHeader: "Acciones",
        ordersPageTitle: "Pedidos",
        addOrderButton: "Añadir Pedido",
        orderSearchPlaceholder: "Buscar pedidos...",
        allStatuses: "Todos los Estados",
        pendingStatus: "Pendiente",
        approvedStatus: "Aprobado",
        rejectedStatus: "Rechazado",
        completedStatus: "Completado",
        studentNumberTableHeader: "Número de Estudiante",
        articleTableHeader: "Artículo",
        statusTableHeader: "Estado",
        dateTableHeader: "Fecha",
        commentsTableHeader: "Comentarios",
        returnsPageTitle: "Devoluciones",
        addReturnButton: "Añadir Devolución",
        returnSearchPlaceholder: "Buscar devoluciones...",
        allConditions: "Todas las Condiciones",
        goodCondition: "Bueno",
        damagedCondition: "Dañado",
        lostCondition: "Perdido",
        qrScanPageTitle: "Escáner de Código QR",
        qrScannerText1: "El escáner QR se implementará aquí",
        qrScannerText2: "Esta función permitirá escanear códigos QR para una búsqueda rápida de artículos",
        addItemModalTitle: "Añadir Artículo",
        saveButton: "Guardar",
        cancelButton: "Cancelar",
        addOrderModalTitle: "Añadir Pedido",
        addReturnModalTitle: "Añadir Devolución",
        returnDateTableHeader: "Fecha de Devolución",
        conditionTableHeader: "Condición",

        // New keys for dropdowns and toasts
        selectArticle: "Seleccionar un Artículo",
        failedToLoadArticlesForDropdown: "No se pudieron cargar los artículos para el menú desplegable.",
        editItemModalTitle: "Editar Artículo", // New
        editOrderModalTitle: "Editar Pedido",
        editReturnModalTitle: "Editar Devolución",
        confirmDeleteItem: "¿Eliminar este artículo?", // New
        confirmDeleteOrder: "¿Eliminar este pedido?", // New
        confirmDeleteReturn: "¿Eliminar esta devolución?", // New
        confirmDeleteUser: "¿Eliminar este usuario?", // New
        savedSuccessfully: "Guardado correctamente", // New
        failedToSave: "Error al guardar: ", // New (adjusted for error.message)
        failedToLoadDashboardData: "No se pudieron cargar los datos del panel de control", // New
        usersMenuItem: "Usuarios", // New (for dynamic menu item)

        // New keys for dynamic content and toasts
        noOrdersYet: "Aún no hay pedidos. Haz clic en \"Añadir Pedido\" para crear uno.",
        noReturnsYet: "Aún no hay devoluciones. Haz clic en \"Añadir Devolución\" para crear una.",
        noRecentActivity: "No hay actividad reciente para mostrar.",
        editText: "Editar",
        deleteText: "Eliminar",
        orderedText: "pidió",
        returnedText: "devolvió",
        usersPageTitle: "Usuarios",
        userSearchPlaceholder: "Buscar usuarios...",
        roleTableHeader: "Rol",
        noUsersYet: "Aún no hay usuarios.",
        userRole: "Usuario",
        adminRole: "Administrador",

        // Toasts
        failedToLoadItem: "No se pudo cargar el artículo",
        itemDeleted: "Artículo eliminado",
        failedToDelete: "No se pudo eliminar",
        failedToLoadOrders: "No se pudieron cargar los pedidos",
        orderDeleted: "Pedido eliminado",
        failedToLoadReturns: "No se pudieron cargar las devoluciones",
        returnDeleted: "Devolución eliminada",
        userRoleUpdated: "Rol de usuario actualizado",
        failedToUpdateRole: "No se pudo actualizar el rol",
        userDeleted: "Usuario eliminado",
        // 'failedToSave' is now generic and includes error.message
        // 'noInventoryItems' is already there
        orderNotFound: "Pedido no encontrado o sin cambios (o no autorizado).",
        returnNotFound: "Devolución no encontrada o sin cambios (o no autorizado).",
        youCannotChangeOwnRole: "No puedes cambiar tu propio rol.",
        youCannotDeleteOwnAccount: "No puedes eliminar tu propia cuenta.",
        dashboardLoaded: "Datos del panel de control recuperados correctamente",
        databaseError: "Error de base de datos: ",
        methodNotAllowed: "Método no permitido.",
        authenticationRequired: "Autenticación requerida.",
        invalidOrExpiredToken: "Token inválido o caducado.",
        usernameAndPasswordRequired: "Se requiere nombre de usuario y contraseña.",
        loginSuccessful: "Inicio de sesión exitoso",
        invalidCredentials: "Credenciales inválidas.",
        allFieldsRequired: "Todos los campos son obligatorios.",
        passwordsDoNotMatch: "Las contraseñas no coinciden.",
        usernameAlreadyExists: "El nombre de usuario ya existe.",
        registrationSuccessful: "Registro exitoso",
        registrationFailed: "Registro fallido.",
        nameAndPositiveQuantityRequired: "Se requiere nombre y una cantidad positiva.",
        inventoryItemAdded: "Artículo de inventario añadido correctamente.",
        failedToAddInventory: "No se pudo añadir el artículo de inventario.",
        idNamePositiveQuantityRequired: "Se requiere ID, nombre y una cantidad positiva.",
        inventoryItemUpdated: "Artículo de inventario actualizado correctamente.",
        inventoryItemNotFound: "Artículo de inventario no encontrado o sin cambios.",
        itemidRequired: "Se requiere el ID del artículo.",
        inventoryItemDeleted: "Artículo de inventario eliminado correctamente.",
        studentNumberNameArticleDateRequired: "Se requiere número de estudiante, nombre, artículo y fecha.",
        orderAdded: "Pedido añadido correctamente.",
        failedToAddOrder: "No se pudo añadir el pedido.",
        idStudentNumberNameArticleDateRequired: "Se requiere ID, número de estudiante, nombre, artículo y fecha.",
        orderUpdated: "Pedido actualizado correctamente.",
        orderIdRequired: "Se requiere el ID del pedido.",
        orderDeletedSuccess: "Pedido eliminado correctamente.",
        articleStudentNumberNameReturnDateRequired: "Se requiere artículo, número de estudiante, nombre y fecha de devolución.",
        returnAdded: "Devolución añadida correctamente.",
        failedToAddReturn: "No se pudo añadir la devolución.",
        idArticleStudentNumberNameReturnDateRequired: "Se requiere ID, artículo, número de estudiante, nombre y fecha de devolución.",
        returnUpdated: "Devolución actualizada correctamente.",
        returnIdRequired: "Se requiere el ID de la devolución.",
        returnDeletedSuccess: "Devolución eliminada correctamente.",
        userIdAndValidRoleRequired: "Se requiere ID de usuario y un rol válido ('user' o 'admin').",

        // Footer Translations
        footerAppTitle: "Almacén de Vista College",
        footerDescription: "Tu sistema de gestión de almacenes eficiente para Vista College.",
        footerAddress: "Postbus 200, 6130 AE Sittard",
        footerPhone: "+31 88 010 3300",
        footerEmail: "info@vistacollege.nl",
        footerQuickLinks: "Enlaces Rápidos",
        footerLinkDocs: "Documentación",
        footerLinkWebsite: "Sitio Web",
        footerLinkDiscord: "Discord de Soporte",
        footerLinkPrivacy: "Política de Privacidad",
        footerFollowUs: "Síguenos",
        footerCopyright: "&copy; 2025 Almacén de Vista College. Todos los derechos reservados.",
        footerDisclaimer: "Aviso Legal",
        footerTerms: "Términos de Servicio",
    },
    nl: {
        appTitle: "Vista Magazijn Leningen",
        systemName: "Magazijn Beheersysteem",
        usernameLabel: "Gebruikersnaam",
        passwordLabel: "Wachtwoord",
        loginButton: "Inloggen",
        noAccountText: "Nog geen account?",
        registerLink: "Registreren",
        confirmPasswordLabel: "Bevestig Wachtwoord",
        registerButton: "Registreren",
        hasAccountText: "Al een account?",
        loginHereLink: "Hier inloggen",
        warehouseAppTitle: "Vista College Magazijn",
        dashboardMenuItem: "Dashboard",
        inventoryMenuItem: "Inventaris",
        ordersMenuItem: "Bestellingen",
        returnsMenuItem: "Retouren",
        qrScanMenuItem: "QR Scan",
        logoutButton: "Uitloggen",
        logoutText: "Uitloggen",
        dashboardPageTitle: "Dashboard",
        totalItemsCard: "Totaal Aantal Items",
        pendingOrdersCard: "Openstaande Bestellingen",
        recentReturnsCard: "Recente Retouren",
        lowStockItemsCard: "Items met Lage Voorraad",
        totalUsersCard: "Totaal Aantal Gebruikers",
        recentActivityCard: "Recente Activiteit",
        inventoryPageTitle: "Inventaris",
        addItemButton: "Item Toevoegen",
        nameTableHeader: "Naam",
        quantityTableHeader: "Aantal",
        locationTableHeader: "Locatie",
        inspectionDateTableHeader: "Keuringsdatum",
        descriptionTableHeader: "Beschrijving",
        actionsTableHeader: "Acties",
        ordersPageTitle: "Bestellingen",
        addOrderButton: "Bestelling Toevoegen",
        orderSearchPlaceholder: "Zoek bestellingen...",
        allStatuses: "Alle Statussen",
        pendingStatus: "In Afwachting",
        approvedStatus: "Goedgekeurd",
        rejectedStatus: "Afgewezen",
        completedStatus: "Voltooid",
        studentNumberTableHeader: "Leerlingnummer",
        articleTableHeader: "Artikel",
        statusTableHeader: "Status",
        dateTableHeader: "Datum",
        commentsTableHeader: "Opmerkingen",
        returnsPageTitle: "Retouren",
        addReturnButton: "Retour Toevoegen",
        returnSearchPlaceholder: "Zoek retouren...",
        allConditions: "Alle Condities",
        goodCondition: "Goed",
        damagedCondition: "Beschadigd",
        lostCondition: "Verloren",
        qrScanPageTitle: "QR Code Scanner",
        qrScannerText1: "QR Scanner wordt hier geïmplementeerd",
        qrScannerText2: "Deze functie maakt het mogelijk om QR codes te scannen voor snelle item lookup",
        addItemModalTitle: "Item Toevoegen",
        saveButton: "Opslaan",
        cancelButton: "Annuleren",
        addOrderModalTitle: "Bestelling Toevoegen",
        addReturnModalTitle: "Retour Toevoegen",
        returnDateTableHeader: "Inleverdatum",
        conditionTableHeader: "Conditie",

        // New keys for dropdowns and toasts
        selectArticle: "Selecteer een Artikel",
        failedToLoadArticlesForDropdown: "Laden van artikelen voor dropdown mislukt.",
        editItemModalTitle: "Item Bewerken", // New
        editOrderModalTitle: "Bestelling Bewerken",
        editReturnModalTitle: "Retour Bewerken",
        confirmDeleteItem: "Dit item verwijderen?", // New
        confirmDeleteOrder: "Deze bestelling verwijderen?", // New
        confirmDeleteReturn: "Deze retour verwijderen?", // New
        confirmDeleteUser: "Deze gebruiker verwijderen?", // New
        savedSuccessfully: "Succesvol opgeslagen", // New
        failedToSave: "Opslaan mislukt: ", // New (adjusted for error.message)
        failedToLoadDashboardData: "Laden van dashboardgegevens mislukt", // New
        usersMenuItem: "Gebruikers", // New (for dynamic menu item)

        // New keys for dynamic content and toasts
        noOrdersYet: "Nog geen bestellingen. Klik op \"Bestelling Toevoegen\" om er een aan te maken.",
        noReturnsYet: "Nog geen retouren. Klik op \"Retour Toevoegen\" om er een aan te maken.",
        noRecentActivity: "Geen recente activiteit om weer te geven.",
        editText: "Bewerken",
        deleteText: "Verwijderen",
        orderedText: "heeft besteld",
        returnedText: "heeft geretourneerd",
        usersPageTitle: "Gebruikers",
        userSearchPlaceholder: "Zoek gebruikers...",
        roleTableHeader: "Rol",
        noUsersYet: "Nog geen gebruikers.",
        userRole: "Gebruiker",
        adminRole: "Beheerder",

        // Toasts
        failedToLoadItem: "Laden van item mislukt",
        itemDeleted: "Item verwijderd",
        failedToDelete: "Verwijderen mislukt",
        failedToLoadOrders: "Laden van bestellingen mislukt",
        orderDeleted: "Bestelling verwijderd",
        failedToLoadReturns: "Laden van retouren mislukt",
        returnDeleted: "Retour verwijderd",
        userRoleUpdated: "Gebruikersrol bijgewerkt",
        failedToUpdateRole: "Bijwerken van rol mislukt",
        userDeleted: "Gebruiker verwijderd",
        // 'failedToSave' is now generic and includes error.message
        // 'noInventoryItems' is already there
        orderNotFound: "Bestelling niet gevonden of geen wijzigingen aangebracht (of ongeautoriseerd).",
        returnNotFound: "Retour niet gevonden of geen wijzigingen aangebracht (of ongeautoriseerd).",
        youCannotChangeOwnRole: "Je kunt je eigen rol niet wijzigen.",
        youCannotDeleteOwnAccount: "Je kunt je eigen account niet verwijderen.",
        dashboardLoaded: "Dashboardgegevens succesvol opgehaald",
        databaseError: "Databasefout: ",
        methodNotAllowed: "Methode niet toegestaan.",
        authenticationRequired: "Authenticatie vereist.",
        invalidOrExpiredToken: "Ongeldige of verlopen token.",
        usernameAndPasswordRequired: "Gebruikersnaam en wachtwoord zijn vereist.",
        loginSuccessful: "Inloggen succesvol",
        invalidCredentials: "Ongeldige inloggegevens.",
        allFieldsRequired: "Alle velden zijn verplicht.",
        passwordsDoNotMatch: "Wachtwoorden komen niet overeen.",
        usernameAlreadyExists: "Gebruikersnaam bestaat al.",
        registrationSuccessful: "Registratie succesvol",
        registrationFailed: "Registratie mislukt.",
        nameAndPositiveQuantityRequired: "Naam en een positieve hoeveelheid zijn vereist.",
        inventoryItemAdded: "Inventarisitem succesvol toegevoegd.",
        failedToAddInventory: "Toevoegen van inventarisitem mislukt.",
        idNamePositiveQuantityRequired: "ID, naam en een positieve hoeveelheid zijn vereist.",
        inventoryItemUpdated: "Inventarisitem succesvol bijgewerkt.",
        inventoryItemNotFound: "Inventarisitem niet gevonden of geen wijzigingen aangebracht.",
        itemidRequired: "Item ID is vereist.",
        inventoryItemDeleted: "Inventarisitem succesvol verwijderd.",
        studentNumberNameArticleDateRequired: "Leerlingnummer, naam, artikel en datum zijn vereist.",
        orderAdded: "Bestelling succesvol toegevoegd.",
        failedToAddOrder: "Toevoegen van bestelling mislukt.",
        idStudentNumberNameArticleDateRequired: "ID, leerlingnummer, naam, artikel en datum zijn vereist.",
        orderUpdated: "Bestelling succesvol bijgewerkt.",
        orderIdRequired: "Bestelling ID is vereist.",
        orderDeletedSuccess: "Bestelling succesvol verwijderd.",
        articleStudentNumberNameReturnDateRequired: "Artikel, leerlingnummer, naam en inleverdatum zijn vereist.",
        returnAdded: "Retour succesvol toegevoegd.",
        failedToAddReturn: "Toevoegen van retour mislukt.",
        idArticleStudentNumberNameReturnDateRequired: "ID, artikel, leerlingnummer, naam en inleverdatum zijn vereist.",
        returnUpdated: "Retour succesvol bijgewerkt.",
        returnIdRequired: "Retour ID is vereist.",
        returnDeletedSuccess: "Retour succesvol verwijderd.",
        userIdAndValidRoleRequired: "Gebruikers ID en een geldige rol ('user' of 'admin') zijn vereist.",

        // Footer Translations
        footerAppTitle: "Vista College Magazijn",
        footerDescription: "Jouw efficiënte magazijnbeheersysteem voor Vista College.",
        footerAddress: "Postbus 200, 6130 AE Sittard",
        footerPhone: "+31 88 010 3300",
        footerEmail: "info@vistacollege.nl",
        footerQuickLinks: "Snelle Links",
        footerLinkDocs: "Documentatie",
        footerLinkWebsite: "Website",
        footerLinkDiscord: "Support Discord",
        footerLinkPrivacy: "Privacybeleid",
        footerFollowUs: "Volg Ons",
        footerCopyright: "&copy; 2025 Vista College Magazijn. Alle rechten voorbehouden.",
        footerDisclaimer: "Disclaimer",
        footerTerms: "Servicevoorwaarden",
    }
};


function getTranslatedString(key, lang = 'en') {
    return translations[lang]?.[key] || key;
}

function applyStaticTranslations(lang) {
    const elements = document.querySelectorAll('[data-lang-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.setAttribute('placeholder', translations[lang][key]);
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    if (document.title) {
        document.title = getTranslatedString('appTitle', lang);
    }
}

// Refined: This function now checks if a user is logged in before attempting to load dynamic data.
function applyDynamicContentTranslations() {
    const currentLang = window.getStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE) || 'en';
    console.log("LANG: applyDynamicContentTranslations called. CurrentUser:", window.currentUser);

    if (!window.currentUser) {
        console.log("LANG: Not logged in. Skipping dynamic content data load for now.");
        // If not logged in, we only apply static translations,
        // dynamic content (like dashboard stats) will be loaded after login.
        return; 
    }

    // Only proceed to load dynamic content if a user is logged in
    if (typeof window.showPage === 'function' && window.currentPage) {
        console.log(`LANG: Re-rendering current page (${window.currentPage}) for translations.`);
        window.showPage(window.currentPage); // Re-render the current page
    } else {
        // Fallback for initial load or if showPage isn't ready
        console.log("LANG: showPage not ready or no currentPage. Attempting direct data loads.");
        if (document.getElementById('dashboardPage')?.classList.contains('active') && typeof window.loadDashboardData === 'function') {
            window.loadDashboardData();
        }
        if (document.getElementById('inventoryPage')?.classList.contains('active') && typeof window.loadInventory === 'function') {
            window.loadInventory();
        }
        if (document.getElementById('ordersPage')?.classList.contains('active') && typeof window.loadOrders === 'function') {
            window.loadOrders(
                document.getElementById('orderSearch')?.value || '',
                document.getElementById('orderStatusFilter')?.value || ''
            );
        }
        if (document.getElementById('returnsPage')?.classList.contains('active') && typeof window.loadReturns === 'function') {
            window.loadReturns(
                document.getElementById('returnSearch')?.value || '',
                document.getElementById('returnConditionFilter')?.value || ''
            );
        }
        if (document.getElementById('usersPage')?.classList.contains('active') && typeof window.loadUsers === 'function') {
            window.loadUsers();
        }
    }
}


function setLanguage(lang) {
    console.log("LANG: setLanguage called for:", lang);
    window.setStoredValue(window.CONFIG.STORAGE_KEYS.LANGUAGE, lang); // Save selected language
    applyStaticTranslations(lang);
    applyDynamicContentTranslations(); // This will now check for login state
}

// Expose globally
window.translations = translations;
window.getTranslatedString = getTranslatedString;
window.applyStaticTranslations = applyStaticTranslations;
window.applyDynamicContentTranslations = applyDynamicContentTranslations;
window.setLanguage = setLanguage;

// Override window.showToast from utils.js to provide translation
const originalShowToast_util = window.showToast;
window.showToast = (messageKey, type = 'info') => {
    const currentLang = document.getElementById('languageSelector')?.value || 'en';
    const translatedMessage = getTranslatedString(messageKey, currentLang);
    originalShowToast_util(translatedMessage, type);
};