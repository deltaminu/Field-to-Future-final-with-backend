<?php
include 'db.php';
$data = json_decode(file_get_contents("market.json"), true);
$count = 0;
foreach ($data as $row) {
    $stmt = $conn->prepare("INSERT INTO market_prices (crop, region, pricePerKgTk, date) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssds", $row['crop'], $row['region'], $row['pricePerKgTk'], $row['date']);
    $stmt->execute();
    $count++;
}
echo json_encode(["success"=>true, "imported"=>$count]);
?>
