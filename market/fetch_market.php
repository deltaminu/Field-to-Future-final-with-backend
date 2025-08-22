<?php
include 'db.php';

try {
    $result = $conn->query("SELECT * FROM market_prices ORDER BY id DESC");
    $data = [];
    while ($row = $result->fetch_assoc()) { $data[] = $row; }
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Fetch failed"]);
}
$conn->close();
?>
