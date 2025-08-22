<?php
include 'db.php';

$nameBn = $_POST['nameBn'] ?? null;
$season = $_POST['season'] ?? null;
$region = $_POST['region'] ?? null;
$soilPrepBn = $_POST['soilPrepBn'] ?? null;
$image = $_POST['image'] ?? null;

try {
    $stmt = $conn->prepare("INSERT INTO crops (nameBn, season, region, soilPrepBn, image) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $nameBn, $season, $region, $soilPrepBn, $image);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok, "id"=>$conn->insert_id]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Insert failed"]);
}
$conn->close();
?>
