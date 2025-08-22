<?php
include 'db.php';

$crop = $_GET['crop'] ?? null;

try {
    $stmt = $conn->prepare("SELECT * FROM market_prices WHERE crop = ?");
    $stmt->bind_param("s", $crop);
    $stmt->execute();
    $result = $stmt->get_result();
    $data = [];
    while ($row = $result->fetch_assoc()) { $data[] = $row; }
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Fetch failed"]);
}
$conn->close();
?>
