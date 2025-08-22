<?php
include 'db.php';

$crop = $_POST['crop'] ?? null;
$nameBn = $_POST['nameBn'] ?? null;
$symptomsBn = $_POST['symptomsBn'] ?? null;
$treatmentBn = $_POST['treatmentBn'] ?? null;
$image = $_POST['image'] ?? null;

try {
    $stmt = $conn->prepare("INSERT INTO pests (crop, nameBn, symptomsBn, treatmentBn, image) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $crop, $nameBn, $symptomsBn, $treatmentBn, $image);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok, "id"=>$conn->insert_id]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Insert failed"]);
}
$conn->close();
?>
