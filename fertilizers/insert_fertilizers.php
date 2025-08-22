<?php
include 'db.php';

$crop = $_POST['crop'] ?? null;
$ureaKgPerBigha = $_POST['ureaKgPerBigha'] ?? null;
$dapKgPerBigha = $_POST['dapKgPerBigha'] ?? null;
$mopKgPerBigha = $_POST['mopKgPerBigha'] ?? null;
$scheduleBn = $_POST['scheduleBn'] ?? null;

try {
    $stmt = $conn->prepare("INSERT INTO fertilizers (crop, ureaKgPerBigha, dapKgPerBigha, mopKgPerBigha, scheduleBn) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("siiis", $crop, $ureaKgPerBigha, $dapKgPerBigha, $mopKgPerBigha, $scheduleBn);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok, "id"=>$conn->insert_id]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Insert failed"]);
}
$conn->close();
?>
