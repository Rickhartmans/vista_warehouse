<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
// Database configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'vista_warehouse'); // Your database name
define('DB_USER', 'root');           // Your database username
define('DB_PASS', 'blokxvip8!');               // Your database password

// JWT Secret (for token generation) - CHANGE THIS TO A STRONG, UNIQUE STRING
define('JWT_SECRET', '$2y$12$G/fLZLmZVnUYE3q/BwLGBevmMUE9glepIELRw7KDtopTpAjW3ApGu');

// Token expiration time (e.g., 1 hour)
define('TOKEN_EXPIRATION_SECONDS', 3600); 

// Establish database connection
try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4", DB_USER, DB_PASS);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
?>