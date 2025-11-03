<?php
require_once 'helpers.php';

$user = authenticate_user($pdo); // Authenticate the user
authorize_admin($user); // Only admins can manage inventory

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->query("SELECT * FROM inventory ORDER BY created_at DESC");
    $inventory_items = $stmt->fetchAll();
    send_json_response($inventory_items);

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $naam = $data['naam'] ?? '';
    $aantal = $data['aantal'] ?? 0;
    $locatie = $data['locatie'] ?? null;
    $keuringsdatum = $data['keuringsdatum'] ?? null;
    $beschrijving = $data['beschrijving'] ?? null;

    if (empty($naam) || $aantal <= 0) {
        send_error_response("Name and a positive quantity are required.", 422);
    }

    $stmt = $pdo->prepare("INSERT INTO inventory (naam, aantal, locatie, keuringsdatum, beschrijving) VALUES (:naam, :aantal, :locatie, :keuringsdatum, :beschrijving)");
    if ($stmt->execute([
        'naam' => $naam,
        'aantal' => $aantal,
        'locatie' => $locatie,
        'keuringsdatum' => $keuringsdatum,
        'beschrijving' => $beschrijving
    ])) {
        send_json_response(['id' => $pdo->lastInsertId()], 201, "Inventory item added successfully.");
    } else {
        send_error_response("Failed to add inventory item.", 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);

    $id = $data['id'] ?? 0;
    $naam = $data['naam'] ?? '';
    $aantal = $data['aantal'] ?? 0;
    $locatie = $data['locatie'] ?? null;
    $keuringsdatum = $data['keuringsdatum'] ?? null;
    $beschrijving = $data['beschrijving'] ?? null;

    if (empty($id) || empty($naam) || $aantal <= 0) {
        send_error_response("ID, name and a positive quantity are required.", 422);
    }

    $stmt = $pdo->prepare("UPDATE inventory SET naam = :naam, aantal = :aantal, locatie = :locatie, keuringsdatum = :keuringsdatum, beschrijving = :beschrijving WHERE id = :id");
    if ($stmt->execute([
        'naam' => $naam,
        'aantal' => $aantal,
        'locatie' => $locatie,
        'keuringsdatum' => $keuringsdatum,
        'beschrijving' => $beschrijving,
        'id' => $id
    ])) {
        if ($stmt->rowCount() > 0) {
            send_json_response(null, 200, "Inventory item updated successfully.");
        } else {
            send_error_response("Inventory item not found or no changes made.", 404);
        }
    } else {
        send_error_response("Failed to update inventory item.", 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? 0;

    if (empty($id)) {
        send_error_response("Item ID is required.", 422);
    }

    $stmt = $pdo->prepare("DELETE FROM inventory WHERE id = :id");
    if ($stmt->execute(['id' => $id])) {
        if ($stmt->rowCount() > 0) {
            send_json_response(null, 200, "Inventory item deleted successfully.");
        } else {
            send_error_response("Inventory item not found.", 404);
        }
    } else {
        send_error_response("Failed to delete inventory item.", 500);
    }

} else {
    send_error_response("Method not allowed.", 405);
}
?>