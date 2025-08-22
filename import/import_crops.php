<?php
include 'db.php';
$data = json_decode(file_get_contents("crops.json"), true);
$count = 0;
foreach ($data as $row) {
    $stmt = $conn->prepare("INSERT INTO crops (id, nameBn, season, region, soilPrepBn, image) VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE nameBn=VALUES(nameBn), season=VALUES(season), region=VALUES(region), soilPrepBn=VALUES(soilPrepBn), image=VALUES(image)");
    $id = $row['id'] ?? null;
    if ($id === null) { // if no id, let auto-increment handle
        $stmt = $conn->prepare("INSERT INTO crops (nameBn, season, region, soilPrepBn, image) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $row['nameBn'], $row['season'], $row['region'], $row['soilPrepBn'], $row['image']);
    } else {
        $stmt->bind_param("isssss", $row['id'], $row['nameBn'], $row['season'], $row['region'], $row['soilPrepBn'], $row['image']);
    }
    $stmt->execute();
    $count++;
}
echo json_encode(["success"=>true, "imported"=>$count]);
?>
