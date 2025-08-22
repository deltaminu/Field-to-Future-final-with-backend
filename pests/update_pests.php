<?php
include 'db.php';

$id = intval($_POST['id'] ?? 0);
$crop = $_POST['crop'] ?? null;
$nameBn = $_POST['nameBn'] ?? null;
$symptomsBn = $_POST['symptomsBn'] ?? null;
$treatmentBn = $_POST['treatmentBn'] ?? null;
$image = $_POST['image'] ?? null;

try {
    $stmt = $conn->prepare("UPDATE pests SET crop = ?, nameBn = ?, symptomsBn = ?, treatmentBn = ?, image = ? WHERE id = ?");
    $stmt->bind_param("sssssi", $crop, $nameBn, $symptomsBn, $treatmentBn, $image, $id);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Update failed"]);
}
$conn->close();
?>
