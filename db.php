<?php
// Update credentials if you change them in InfinityFree
$host = "sql111.infinityfree.com";
$user = "if0_39761077";
$pass = "pP0gswQWEqv3Rq";
$db   = "if0_39761077_agriculture_db";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
header("Content-Type: application/json; charset=UTF-8");

try {
    $conn = new mysqli($host, $user, $pass, $db);
    $conn->set_charset("utf8mb4");
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "DB connection failed"]);
    exit;
}
?>
