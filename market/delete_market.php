<?php
include 'db.php';

$id = intval($_POST['id'] ?? ($_GET['id'] ?? 0));
try {
    $stmt = $conn->prepare("DELETE FROM market_prices WHERE id = ?");
    $stmt->bind_param("i", $id);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Delete failed"]);
}
$conn->close();
?>
