<?php
include 'db.php';

$id = intval($_POST['id'] ?? 0);
$crop = $_POST['crop'] ?? null;
$region = $_POST['region'] ?? null;
$pricePerKgTk = $_POST['pricePerKgTk'] ?? null;
$date = $_POST['date'] ?? null;

try {
    $stmt = $conn->prepare("UPDATE market_prices SET crop = ?, region = ?, pricePerKgTk = ?, date = ? WHERE id = ?");
    $stmt->bind_param("ssdsi", $crop, $region, $pricePerKgTk, $date, $id);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Update failed"]);
}
$conn->close();
?>
