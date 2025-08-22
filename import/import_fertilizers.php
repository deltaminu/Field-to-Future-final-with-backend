<?php
include 'db.php';
$data = json_decode(file_get_contents("fertilizer.json"), true);
$count = 0;
foreach ($data as $row) {
    $stmt = $conn->prepare("INSERT INTO fertilizers (crop, ureaKgPerBigha, dapKgPerBigha, mopKgPerBigha, scheduleBn) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("siiis", $row['crop'], $row['ureaKgPerBigha'], $row['dapKgPerBigha'], $row['mopKgPerBigha'], $row['scheduleBn']);
    $stmt->execute();
    $count++;
}
echo json_encode(["success"=>true, "imported"=>$count]);
?>
