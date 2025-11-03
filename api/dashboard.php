<?php
require_once 'helpers.php';

$user = authenticate_user($pdo);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $dashboard_data = [];

    if ($user['role'] === 'admin') {
        // Admin-specific stats
        try {
            $stmt_inventory = $pdo->query("SELECT COUNT(*) AS total_inventory FROM inventory");
            $result = $stmt_inventory->fetch();
            $dashboard_data['total_inventory'] = $result['total_inventory'] ?? 0;

            $stmt_pending_orders = $pdo->query("SELECT COUNT(*) AS pending_orders FROM orders WHERE status = 'pending'");
            $result = $stmt_pending_orders->fetch();
            $dashboard_data['pending_orders'] = $result['pending_orders'] ?? 0;

            $stmt_total_returns = $pdo->query("SELECT COUNT(*) AS total_returns FROM returns");
            $result = $stmt_total_returns->fetch();
            $dashboard_data['total_returns'] = $result['total_returns'] ?? 0;

            $stmt_low_stock = $pdo->query("SELECT COUNT(*) AS low_stock FROM inventory WHERE aantal < 10");
            $result = $stmt_low_stock->fetch();
            $dashboard_data['low_stock'] = $result['low_stock'] ?? 0;

            $stmt_total_users = $pdo->query("SELECT COUNT(*) AS total_users FROM users");
            $result = $stmt_total_users->fetch();
            $dashboard_data['total_users'] = $result['total_users'] ?? 0;

            error_log("Dashboard stats for admin: " . json_encode($dashboard_data));

        } catch (PDOException $e) {
            error_log("Database error in dashboard: " . $e->getMessage());
            send_error_response("Database error: " . $e->getMessage(), 500);
        }

    } else {
        // Regular user-specific stats
        try {
            $stmt_my_orders = $pdo->prepare("SELECT COUNT(*) AS my_orders FROM orders WHERE user_id = :user_id");
            $stmt_my_orders->execute(['user_id' => $user['id']]);
            $result = $stmt_my_orders->fetch();
            $dashboard_data['my_orders'] = $result['my_orders'] ?? 0;

            $stmt_my_pending_orders = $pdo->prepare("SELECT COUNT(*) AS my_pending_orders FROM orders WHERE user_id = :user_id AND status = 'pending'");
            $stmt_my_pending_orders->execute(['user_id' => $user['id']]);
            $result = $stmt_my_pending_orders->fetch();
            $dashboard_data['my_pending_orders'] = $result['my_pending_orders'] ?? 0;

            $stmt_my_returns = $pdo->prepare("SELECT COUNT(*) AS my_returns FROM returns WHERE user_id = :user_id");
            $stmt_my_returns->execute(['user_id' => $user['id']]);
            $result = $stmt_my_returns->fetch();
            $dashboard_data['my_returns'] = $result['my_returns'] ?? 0;

            // Not applicable for users
            $dashboard_data['total_inventory'] = null;
            $dashboard_data['pending_orders'] = null;
            $dashboard_data['total_returns'] = null;
            $dashboard_data['low_stock'] = null;
            $dashboard_data['total_users'] = null;

        } catch (PDOException $e) {
            error_log("Database error in dashboard: " . $e->getMessage());
            send_error_response("Database error: " . $e->getMessage(), 500);
        }
    }

    send_json_response($dashboard_data, 200, "Dashboard data retrieved successfully");
} else {
    send_error_response("Method not allowed.", 405);
}
?>