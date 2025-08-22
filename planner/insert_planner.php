<?php
include 'db.php';

$month = $_POST['month'] ?? null;
$crop = $_POST['crop'] ?? null;
$actionType = $_POST['actionType'] ?? null;
$notesBn = $_POST['notesBn'] ?? null;

try {
    $stmt = $conn->prepare("INSERT INTO planner (month, crop, actionType, notesBn) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("isss", $month, $crop, $actionType, $notesBn);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok, "id"=>$conn->insert_id]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Insert failed"]);
}
$conn->close();
?>
