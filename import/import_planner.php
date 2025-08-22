<?php
include 'db.php';
$data = json_decode(file_get_contents("planner.json"), true);
$count = 0;
foreach ($data as $row) {
    $stmt = $conn->prepare("INSERT INTO planner (month, crop, actionType, notesBn) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("isss", $row['month'], $row['crop'], $row['actionType'], $row['notesBn']);
    $stmt->execute();
    $count++;
}
echo json_encode(["success"=>true, "imported"=>$count]);
?>
