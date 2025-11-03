<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
// ... existing functions like set_cors_headers, send_json_response, etc.

// Add this new function
function get_request_body() {
    return json_decode(file_get_contents('php://input'), true);
}

// ... rest of your helpers.php content

require_once 'config.php';

// Set CORS headers
function set_cors_headers() {
    header("Access-Control-Allow-Origin: *"); // Adjust for production to specific origins
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

set_cors_headers();

// Function to send JSON response
function send_json_response($data, $status = 200, $message = "Success") {
    http_response_code($status);
    echo json_encode(['success' => $status < 400, 'message' => $message, 'data' => $data]);
    exit();
}

// Function to send error response
function send_error_response($message, $status = 400) {
    http_response_code($status);
    echo json_encode(['success' => false, 'message' => $message, 'data' => null]);
    exit();
}

// Function to generate a JWT token
function generate_jwt_token($user_id, $role) {
    $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
    $payload = json_encode([
        'user_id' => $user_id,
        'role' => $role,
        'exp' => time() + TOKEN_EXPIRATION_SECONDS // Token expires in 1 hour
    ]);

    $base64UrlHeader = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
    $base64UrlPayload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));

    $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, JWT_SECRET, true);
    $base64UrlSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));

    return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
}

// Function to validate a JWT token
function validate_jwt_token($token) {
    list($header, $payload, $signature) = explode('.', $token);

    $expectedSignature = hash_hmac('sha256', $header . "." . $payload, JWT_SECRET, true);
    $base64UrlExpectedSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($expectedSignature));

    if ($signature !== $base64UrlExpectedSignature) {
        return false; // Invalid signature
    }

    $payloadData = json_decode(base64_decode(str_replace(['-', '_'], ['+', '/'], $payload)), true);

    if (isset($payloadData['exp']) && $payloadData['exp'] < time()) {
        return false; // Token expired
    }

    return $payloadData; // Returns user data from token
}

// Middleware for authentication
function authenticate_user($pdo) {
    $headers = getallheaders();
    $auth_header = $headers['Authorization'] ?? $headers['authorization'] ?? null;

    if (!$auth_header || !preg_match('/Bearer\s(\S+)/', $auth_header, $matches)) {
        send_error_response("Authentication required.", 401);
    }

    $token = $matches[1];
    $payload = validate_jwt_token($token);

    if (!$payload) {
        send_error_response("Invalid or expired token.", 401);
    }

    // Check if the token still exists and is valid in the database
    $stmt = $pdo->prepare("SELECT id, username, role, token_expires_at FROM users WHERE id = :user_id AND token = :token");
    $stmt->execute(['user_id' => $payload['user_id'], 'token' => $token]);
    $user = $stmt->fetch();

    if (!$user || (isset($user['token_expires_at']) && strtotime($user['token_expires_at']) < time())) {
        send_error_response("Invalid or expired token.", 401);
    }

    return $user; // Return authenticated user data
}

// Middleware for authorization (admin role check)
function authorize_admin($user) {
    if ($user['role'] !== 'admin') {
        send_error_response("Authorization required: Admin access only.", 403);
    }
}
?>