<?php
include 'db.php';

$id = intval($_POST['id'] ?? 0);
$month = $_POST['month'] ?? null;
$crop = $_POST['crop'] ?? null;
$actionType = $_POST['actionType'] ?? null;
$notesBn = $_POST['notesBn'] ?? null;

try {
    $stmt = $conn->prepare("UPDATE planner SET month = ?, crop = ?, actionType = ?, notesBn = ? WHERE id = ?");
    $stmt->bind_param("isssi", $month, $crop, $actionType, $notesBn, $id);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Update failed"]);
}
$conn->close();
?>
