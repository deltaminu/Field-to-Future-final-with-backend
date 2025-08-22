<?php
include 'db.php';

$crop = $_POST['crop'] ?? null;
$region = $_POST['region'] ?? null;
$pricePerKgTk = $_POST['pricePerKgTk'] ?? null;
$date = $_POST['date'] ?? null;

try {
    $stmt = $conn->prepare("INSERT INTO market_prices (crop, region, pricePerKgTk, date) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssds", $crop, $region, $pricePerKgTk, $date);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok, "id"=>$conn->insert_id]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Insert failed"]);
}
$conn->close();
?>
