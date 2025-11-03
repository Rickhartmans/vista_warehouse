<?php
require_once 'helpers.php';

$user = authenticate_user($pdo);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $sql = "SELECT * FROM returns";
    $params = [];

    if ($user['role'] === 'user') {
        $sql .= " WHERE user_id = :user_id";
        $params['user_id'] = $user['id'];
    }

    if (isset($_GET['search']) && !empty($_GET['search'])) {
        $search = '%' . $_GET['search'] . '%';
        $sql .= (strpos($sql, 'WHERE') === false ? " WHERE" : " AND") . " (leerlingnr LIKE :search OR naam LIKE :search OR artikel LIKE :search)";
        $params['search'] = $search;
    }

    if (isset($_GET['conditie']) && !empty($_GET['conditie'])) {
        $conditie = $_GET['conditie'];
        $sql .= (strpos($sql, 'WHERE') === false ? " WHERE" : " AND") . " conditie = :conditie";
        $params['conditie'] = $conditie;
    }

    $sql .= " ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $returns = $stmt->fetchAll();
    send_json_response($returns);

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    
    $artikel = $data['artikel'] ?? '';
    $leerlingnr = $data['leerlingnr'] ?? '';
    $naam = $data['naam'] ?? '';
    $inleverdatum = $data['inleverdatum'] ?? '';
    $locatie = $data['locatie'] ?? null;
    $conditie = $data['conditie'] ?? 'good';
    $opmerkingen = $data['opmerkingen'] ?? null;

    if (empty($artikel) || empty($leerlingnr) || empty($naam) || empty($inleverdatum)) {
        send_error_response("Article, student number, name, and return date are required.", 422);
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO returns (artikel, leerlingnr, naam, inleverdatum, locatie, conditie, opmerkingen, user_id) VALUES (:artikel, :leerlingnr, :naam, :inleverdatum, :locatie, :conditie, :opmerkingen, :user_id)");
        if ($stmt->execute([
            'artikel' => $artikel,
            'leerlingnr' => $leerlingnr,
            'naam' => $naam,
            'inleverdatum' => $inleverdatum,
            'locatie' => $locatie,
            'conditie' => $conditie,
            'opmerkingen' => $opmerkingen,
            'user_id' => $user['id']
        ])) {
            send_json_response(['id' => $pdo->lastInsertId()], 201, "Return added successfully.");
        } else {
            send_error_response("Failed to add return.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);

    $id = $data['id'] ?? 0;
    $artikel = $data['artikel'] ?? '';
    $leerlingnr = $data['leerlingnr'] ?? '';
    $naam = $data['naam'] ?? '';
    $inleverdatum = $data['inleverdatum'] ?? '';
    $locatie = $data['locatie'] ?? null;
    $conditie = $data['conditie'] ?? 'good';
    $opmerkingen = $data['opmerkingen'] ?? null;

    if (empty($id) || empty($artikel) || empty($leerlingnr) || empty($naam) || empty($inleverdatum)) {
        send_error_response("ID, article, student number, name, and return date are required.", 422);
    }

    $sql = "UPDATE returns SET artikel = :artikel, leerlingnr = :leerlingnr, naam = :naam, inleverdatum = :inleverdatum, locatie = :locatie, conditie = :conditie, opmerkingen = :opmerkingen WHERE id = :id";
    $params = [
        'artikel' => $artikel,
        'leerlingnr' => $leerlingnr,
        'naam' => $naam,
        'inleverdatum' => $inleverdatum,
        'locatie' => $locatie,
        'conditie' => $conditie,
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
                send_json_response(null, 200, "Return updated successfully.");
            } else {
                send_error_response("Return not found or no changes made (or unauthorized).", 404);
            }
        } else {
            send_error_response("Failed to update return.", 500);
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
        send_error_response("Return ID is required.", 422);
    }

    try {
        $stmt = $pdo->prepare("DELETE FROM returns WHERE id = :id");
        if ($stmt->execute(['id' => $id])) {
            if ($stmt->rowCount() > 0) {
                send_json_response(null, 200, "Return deleted successfully.");
            } else {
                send_error_response("Return not found.", 404);
            }
        } else {
            send_error_response("Failed to delete return.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} else {
    send_error_response("Method not allowed.", 405);
}
?>