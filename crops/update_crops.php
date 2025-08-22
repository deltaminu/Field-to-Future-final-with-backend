<?php
include 'db.php';

$id = intval($_POST['id'] ?? 0);
$nameBn = $_POST['nameBn'] ?? null;
$season = $_POST['season'] ?? null;
$region = $_POST['region'] ?? null;
$soilPrepBn = $_POST['soilPrepBn'] ?? null;
$image = $_POST['image'] ?? null;

try {
    $stmt = $conn->prepare("UPDATE crops SET nameBn = ?, season = ?, region = ?, soilPrepBn = ?, image = ? WHERE id = ?");
    $stmt->bind_param("sssssi", $nameBn, $season, $region, $soilPrepBn, $image, $id);
    $ok = $stmt->execute();
    echo json_encode(["success"=>$ok]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success"=>false, "error"=>"Update failed"]);
}
$conn->close();
?>
