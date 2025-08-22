<?php
include 'db.php';

$id = intval($_POST['id'] ?? 0);
$crop = $_POST['crop'] ?? null;
$ureaKgPerBigha = $_POST['ureaKgPerBigha'] ?? null;
$dapKgPerBigha = $_POST['dapKgPerBigha'] ?? null;
$mopKgPerBigha = $_POST['mopKgPerBigha'] ?? null;
$scheduleBn = $_POST['scheduleBn'] ?? null;

try {
    $stmt = $conn->prepare("UPDATE fertilizers SET crop = ?, ureaKgPerBigha = ?, dapKgPerBigha = ?, mopKgPerBigha = ?, scheduleBn = ? WHERE id = ?");
    $stmt->bind_param("siiisi", $crop, $ureaKgPerBigha, $dapKgPerBigha, $mopKgPerBigha, $scheduleBn, $id);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Update failed"]);
}
$conn->close();
?>
