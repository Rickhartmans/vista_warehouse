<?php
// Keep these lines for debugging during development.
// Remember to remove or comment them out in a production environment.
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once 'helpers.php'; // Make sure helpers.php is correctly included

$user = authenticate_user($pdo); // Authenticate any logged-in user

// --- IMPORTANT CHANGE STARTS HERE ---

// Check the request method and apply authorization accordingly
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Allow any authenticated user to view the inventory
    // This is why we DO NOT call authorize_admin($user) here.
    
    try {
        $stmt = $pdo->query("SELECT * FROM inventory ORDER BY created_at DESC");
        $inventory_items = $stmt->fetchAll();
        send_json_response($inventory_items);
    } catch (PDOException $e) {
        // Log the error for server-side debugging
        error_log("Database error fetching inventory (GET): " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    authorize_admin($user); // Only admins can ADD inventory items
    // Your existing POST logic goes here:
    $data = get_request_body();

    $naam = $data['naam'] ?? '';
    $aantal = $data['aantal'] ?? 0;
    $locatie = $data['locatie'] ?? null;
    $keuringsdatum = $data['keuringsdatum'] ?? null;
    $beschrijving = $data['beschrijving'] ?? null;

    if (empty($naam) || $aantal <= 0) {
        send_error_response("Name and a positive quantity are required.", 422);
    }

    try {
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
            error_log("Failed to add inventory item. ErrorInfo: " . print_r($stmt->errorInfo(), true));
            send_error_response("Failed to add inventory item.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error adding inventory: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    authorize_admin($user); // Only admins can UPDATE inventory items
    // Your existing PUT logic goes here:
    $data = get_request_body();

    $id = $data['id'] ?? 0;
    $naam = $data['naam'] ?? '';
    $aantal = $data['aantal'] ?? 0;
    $locatie = $data['locatie'] ?? null;
    $keuringsdatum = $data['keuringsdatum'] ?? null;
    $beschrijving = $data['beschrijving'] ?? null;

    if (empty($id) || empty($naam) || $aantal <= 0) {
        send_error_response("ID, name and a positive quantity are required.", 422);
    }

    try {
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
            error_log("Failed to update inventory item. ErrorInfo: " . print_r($stmt->errorInfo(), true));
            send_error_response("Failed to update inventory item.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error updating inventory: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    authorize_admin($user); // Only admins can DELETE inventory items
    // Your existing DELETE logic goes here:
    $data = get_request_body();
    $id = $data['id'] ?? 0;

    if (empty($id)) {
        send_error_response("Item ID is required.", 422);
    }

    try {
        $stmt = $pdo->prepare("DELETE FROM inventory WHERE id = :id");
        if ($stmt->execute(['id' => $id])) {
            if ($stmt->rowCount() > 0) {
                send_json_response(null, 200, "Inventory item deleted successfully.");
            } else {
                send_error_response("Inventory item not found.", 404);
            }
        } else {
            error_log("Failed to delete inventory item. ErrorInfo: " . print_r($stmt->errorInfo(), true));
            send_error_response("Failed to delete inventory item.", 500);
        }
    } catch (PDOException $e) {
        error_log("Database error deleting inventory: " . $e->getMessage());
        send_error_response("Database error: " . $e->getMessage(), 500);
    }

} else {
    send_error_response("Method not allowed.", 405);
}
?>
