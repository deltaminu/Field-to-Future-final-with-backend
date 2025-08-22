<?php
include 'db.php';

$month = $_GET['month'] ?? null;

try {
    $stmt = $conn->prepare("SELECT * FROM planner WHERE month = ?");
    $stmt->bind_param("i", $month);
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
