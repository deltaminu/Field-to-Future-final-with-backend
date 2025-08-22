<?php
include 'db.php';
$data = json_decode(file_get_contents("pests.json"), true);
$count = 0;
foreach ($data as $row) {
    $stmt = $conn->prepare("INSERT INTO pests (crop, nameBn, symptomsBn, treatmentBn, image) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $row['crop'], $row['nameBn'], $row['symptomsBn'], $row['treatmentBn'], $row['image']);
    $stmt->execute();
    $count++;
}
echo json_encode(["success"=>true, "imported"=>$count]);
?>
