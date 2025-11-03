<?php
require_once 'helpers.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';

    if (empty($username) || empty($password)) {
        send_error_response("Username and password are required.", 422);
    }

    $stmt = $pdo->prepare("SELECT id, username, password, role FROM users WHERE username = :username");
    $stmt->execute(['username' => $username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        $token = generate_jwt_token($user['id'], $user['role']);
        $token_expires_at = date('Y-m-d H:i:s', time() + TOKEN_EXPIRATION_SECONDS);

        // Store token and its expiration in the database
        $update_stmt = $pdo->prepare("UPDATE users SET token = :token, token_expires_at = :token_expires_at WHERE id = :id");
        $update_stmt->execute(['token' => $token, 'token_expires_at' => $token_expires_at, 'id' => $user['id']]);

        send_json_response([
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'role' => $user['role']
            ]
        ], 200, "Login successful");
    } else {
        send_error_response("Invalid credentials.", 401);
    }
} else {
    send_error_response("Method not allowed.", 405);
}
?>