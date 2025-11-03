<?php
require_once 'helpers.php';

$user = authenticate_user($pdo);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $sql = "SELECT * FROM orders";
    $params = [];

    if ($user['role'] === 'user') {
        $sql .= " WHERE user_id = :user_id";
        $params['user_id'] = $user['id'];
    }

    if (isset($_GET['search']) && !empty($_GET['search'])) {
        $search = '%' . $_GET['search'] . '%';
        $sql .= ($user['role'] === 'user' ? " AND" : " WHERE") . " (leerlingnr LIKE :search OR naam LIKE :search OR artikel LIKE :search)";
        $params['search'] = $search;
    }

    if (isset($_GET['status']) && !empty($_GET['status'])) {
        $status = $_GET['status'];
        $sql .= (strpos($sql, 'WHERE') === false ? " WHERE" : " AND") . " status = :status";
        $params['status'] = $status;
    }

    $sql .= " ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $orders = $stmt->fetchAll();
    send_json_response($orders);

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $leerlingnr = $data['leerlingnr'] ?? '';
    $naam = $data['naam'] ?? '';
    $artikel = $data['artikel'] ?? '';
    $status = $data['status'] ?? 'pending';
    $datum = $data['datum'] ?? '';
    $locatie = $data['locatie'] ?? null;
    $opmerkingen = $data['opmerkingen'] ?? null;

    if (empty($leerlingnr) || empty($naam) || empty($artikel) || empty($datum)) {
        send_error_response("Student number, name, article, and date are required.", 422);
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO orders (leerlingnr, naam, artikel, status, datum, locatie, opmerkingen, user_id) VALUES (:leerlingnr, :naam, :artikel, :status, :datum, :locatie, :opmerkingen, :user_id)");
        if ($stmt->execute([
            'leerlingnr' => $leerlingnr,
            'naam' => $naam,
            'artikel' => $artikel,
            'status' => $status,
            'datum' => $datum,
            'locatie' => $locatie,
            'opmerkingen' => $opmerkingen,
            'user_id' => $user['id']
        ])) {
            send_json_response(['id' => $pdo->lastInsertId()], 201, "Order added successfully.");
        } else {
            send_error_response("Failed to add order.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);

    $id = $data['id'] ?? 0;
    $leerlingnr = $data['leerlingnr'] ?? '';
    $naam = $data['naam'] ?? '';
    $artikel = $data['artikel'] ?? '';
    $status = $data['status'] ?? 'pending';
    $datum = $data['datum'] ?? '';
    $locatie = $data['locatie'] ?? null;
    $opmerkingen = $data['opmerkingen'] ?? null;

    if (empty($id) || empty($leerlingnr) || empty($naam) || empty($artikel) || empty($datum)) {
        send_error_response("ID, student number, name, article, and date are required.", 422);
    }

    $sql = "UPDATE orders SET leerlingnr = :leerlingnr, naam = :naam, artikel = :artikel, status = :status, datum = :datum, locatie = :locatie, opmerkingen = :opmerkingen WHERE id = :id";
    $params = [
        'leerlingnr' => $leerlingnr,
        'naam' => $naam,
        'artikel' => $artikel,
        'status' => $status,
        'datum' => $datum,
        'locatie' => $locatie,
        'opmerkingen' => $opmerkingen,
        'id' => $id
    ];
    
    if ($user['role'] === 'user') {
        $sql .= " AND user_id = :user_id";
        $params['user_id'] = $user['id'];
    }

    try {
        $stmt = $pdo->prepare($sql);
        if ($stmt->execute($params)) {
            if ($stmt->rowCount() > 0) {
                send_json_response(null, 200, "Order updated successfully.");
            } else {
                send_error_response("Order not found or no changes made (or unauthorized).", 404);
            }
        } else {
            send_error_response("Failed to update order.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    authorize_admin($user);

    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? 0;

    if (empty($id)) {
        send_error_response("Order ID is required.", 422);
    }

    try {
        $stmt = $pdo->prepare("DELETE FROM orders WHERE id = :id");
        if ($stmt->execute(['id' => $id])) {
            if ($stmt->rowCount() > 0) {
                send_json_response(null, 200, "Order deleted successfully.");
            } else {
                send_error_response("Order not found.", 404);
            }
        } else {
            send_error_response("Failed to delete order.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} else {
    send_error_response("Method not allowed.", 405);
}
?>