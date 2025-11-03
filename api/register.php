<?php
require_once 'helpers.php';

// Enable debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';
    $confirmPassword = $data['confirmPassword'] ?? '';
    $role = $data['role'] ?? 'user';

    // Debug: Log incoming data
    error_log("Register attempt: username=" . $username);

    if (empty($username) || empty($password) || empty($confirmPassword)) {
        send_error_response("All fields are required.", 422);
    }

    if ($password !== $confirmPassword) {
        send_error_response("Passwords do not match.", 422);
    }

    // Check if username already exists
    try {
        $stmt = $pdo->prepare("SELECT id FROM users WHERE username = :username");
        $stmt->execute(['username' => $username]);
        if ($stmt->fetch()) {
            error_log("Username already exists: " . $username);
            send_error_response("Username already exists.", 409);
        }
    } catch (PDOException $e) {
        error_log("Database error checking username: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

    // Hash password
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // Insert user
    try {
        $stmt = $pdo->prepare("INSERT INTO users (username, password, role) VALUES (:username, :password, :role)");
        $success = $stmt->execute([
            'username' => $username,
            'password' => $hashed_password,
            'role' => $role
        ]);

        if ($success) {
            error_log("User registered successfully: " . $username);
            $user_id = $pdo->lastInsertId();
            $token = generate_jwt_token($user_id, $role);
            $token_expires_at = date('Y-m-d H:i:s', time() + TOKEN_EXPIRATION_SECONDS);

            // Store token
            $update_stmt = $pdo->prepare("UPDATE users SET token = :token, token_expires_at = :token_expires_at WHERE id = :id");
            $update_stmt->execute([
                'token' => $token,
                'token_expires_at' => $token_expires_at,
                'id' => $user_id
            ]);

            send_json_response([
                'token' => $token,
                'user' => [
                    'id' => $user_id,
                    'username' => $username,
                    'role' => $role
                ]
            ], 201, "Registration successful");
        } else {
            error_log("Insert failed for user: " . $username);
            send_error_response("Registration failed.", 500);
        }
    } catch (PDOException $e) {
        error_log("PDO Exception during registration: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }
} else {
    send_error_response("Method not allowed.", 405);
}
?>