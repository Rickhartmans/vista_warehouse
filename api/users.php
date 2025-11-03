<?php
require_once 'helpers.php';

$user = authenticate_user($pdo); // Authenticate the user
authorize_admin($user); // Only admins can access this endpoint

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->query("SELECT id, username, role FROM users ORDER BY username ASC");
    $users = $stmt->fetchAll();
    send_json_response($users);

} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);

    $id = $data['id'] ?? 0;
    $new_role = $data['role'] ?? '';

    if (empty($id) || !in_array($new_role, ['user', 'admin'])) {
        send_error_response("User ID and a valid role ('user' or 'admin') are required.", 422);
    }

    // Prevent an admin from changing their own role or deleting themselves via this endpoint (for safety)
    if ($id == $user['id'] && $new_role !== $user['role']) {
        send_error_response("You cannot change your own role.", 403);
    }

    $stmt = $pdo->prepare("UPDATE users SET role = :role WHERE id = :id");
    if ($stmt->execute(['role' => $new_role, 'id' => $id])) {
        if ($stmt->rowCount() > 0) {
            send_json_response(null, 200, "User role updated successfully.");
        } else {
            send_error_response("User not found or no changes made.", 404);
        }
    } else {
        send_error_response("Failed to update user role.", 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? 0;

    if (empty($id)) {
        send_error_response("User ID is required.", 422);
    }

    // Prevent an admin from deleting themselves
    if ($id == $user['id']) {
        send_error_response("You cannot delete your own account.", 403);
    }

    $stmt = $pdo->prepare("DELETE FROM users WHERE id = :id");
    if ($stmt->execute(['id' => $id])) {
        if ($stmt->rowCount() > 0) {
            send_json_response(null, 200, "User deleted successfully.");
        } else {
            send_error_response("User not found.", 404);
        }
    } else {
        send_error_response("Failed to delete user.", 500);
    }

} else {
    send_error_response("Method not allowed.", 405);
}
?>