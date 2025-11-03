<?php
require_once 'helpers.php'; // Includes config.php and JWT functions

$user = authenticate_user($pdo); // Authenticate the user

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $sql = "SELECT * FROM orders";
    $params = [];
    $where_clauses = [];

    // Apply filters based on user role
    if ($user['role'] === 'user') {
        $where_clauses[] = "user_id = :user_id";
        $params['user_id'] = $user['id'];
    }

    // Add search query
    if (isset($_GET['search']) && !empty($_GET['search'])) {
        $search = '%' . $_GET['search'] . '%';
        $where_clauses[] = "(leerlingnr LIKE :search OR naam LIKE :search OR artikel LIKE :search)";
        $params['search'] = $search;
    }

    // Add status filter
    if (isset($_GET['status']) && !empty($_GET['status'])) {
        $status = $_GET['status'];
        $where_clauses[] = "status = :status";
        $params['status'] = $status;
    }

    if (!empty($where_clauses)) {
        $sql .= " WHERE " . implode(" AND ", $where_clauses);
    }

    $sql .= " ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $orders = $stmt->fetchAll();
    send_json_response($orders);

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = get_request_body();

    $leerlingnr = $data['leerlingnr'] ?? '';
    $naam = $data['naam'] ?? '';
    $artikel = $data['artikel'] ?? '';
    $status = $data['status'] ?? 'pending';
    $datum = $data['datum'] ?? '';
    $opmerkingen = $data['opmerkingen'] ?? null;

    if (empty($leerlingnr) || empty($naam) || empty($artikel) || empty($datum)) {
        send_error_response("Student number, name, article, and date are required.", 422);
    }

    $stmt = $pdo->prepare("INSERT INTO orders (leerlingnr, naam, artikel, status, datum, opmerkingen, user_id) VALUES (:leerlingnr, :naam, :artikel, :status, :datum, :opmerkingen, :user_id)");
    if ($stmt->execute([
        'leerlingnr' => $leerlingnr,
        'naam' => $naam,
        'artikel' => $artikel,
        'status' => $status,
        'datum' => $datum,
        'opmerkingen' => $opmerkingen,
        'user_id' => $user['id'] // Associate order with current user
    ])) {
        send_json_response(['id' => $pdo->lastInsertId()], 201, "Order added successfully.");
    } else {
        error_log("Failed to add order. Error: " . json_encode($stmt->errorInfo()));
        send_error_response("Failed to add order. Please try again.", 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = get_request_body();

    $id = $data['id'] ?? 0;
    $leerlingnr = $data['leerlingnr'] ?? '';
    $naam = $data['naam'] ?? '';
    $artikel = $data['artikel'] ?? '';
    $status = $data['status'] ?? 'pending';
    $datum = $data['datum'] ?? '';
    $opmerkingen = $data['opmerkingen'] ?? null;

    if (empty($id) || empty($leerlingnr) || empty($naam) || empty($artikel) || empty($datum)) {
        send_error_response("ID, student number, name, article, and date are required.", 422);
    }

    // Ensure users can only update their own orders, unless they are admin
    $sql = "UPDATE orders SET leerlingnr = :leerlingnr, naam = :naam, artikel = :artikel, status = :status, datum = :datum, opmerkingen = :opmerkingen WHERE id = :id";
    $params = [
        'leerlingnr' => $leerlingnr,
        'naam' => $naam,
        'artikel' => $artikel,
        'status' => $status,
        'datum' => $datum,
        'opmerkingen' => $opmerkingen,
        'id' => $id
    ];
    if ($user['role'] === 'user') {
        $sql .= " AND user_id = :user_id";
        $params['user_id'] = $user['id'];
    }

    $stmt = $pdo->prepare($sql);
    if ($stmt->execute($params)) {
        if ($stmt->rowCount() > 0) {
            send_json_response(null, 200, "Order updated successfully.");
        } else {
            send_error_response("Order not found or no changes made (or unauthorized).", 404);
        }
    } else {
        error_log("Failed to update order with ID " . $id . ". Error: " . json_encode($stmt->errorInfo()));
        send_error_response("Failed to update order. Please try again.", 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    authorize_admin($user); // Only admins can delete orders

    $data = get_request_body();
    $id = $data['id'] ?? 0;

    if (empty($id)) {
        send_error_response("Order ID is required.", 422);
    }

    $stmt = $pdo->prepare("DELETE FROM orders WHERE id = :id");
    if ($stmt->execute(['id' => $id])) {
        if ($stmt->rowCount() > 0) {
            send_json_response(null, 200, "Order deleted successfully.");
        } else {
            send_error_response("Order not found.", 404);
        }
    } else {
        error_log("Failed to delete order with ID " . $id . ". Error: " . json_encode($stmt->errorInfo()));
        send_error_response("Failed to delete order. Please try again.", 500);
    }

} else {
    send_error_response("Method not allowed.", 405);
}

?>
