<?php

date_default_timezone_set('Asia/Kolkata');

// Default local database configuration
$config = [
    "host" => "localhost",
    "dbname" => "ngo_analytics",
    "username" => "root",
    "password" => ""
];

// Load private hosting configuration if available
$localConfig = __DIR__ . "/database.local.php";

if (file_exists($localConfig)) {
    $config = array_merge(
        $config,
        require $localConfig
    );
}

try {

    $pdo = new PDO(
        "mysql:host={$config['host']};dbname={$config['dbname']};charset=utf8mb4",
        $config["username"],
        $config["password"]
    );

    $pdo->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

    $pdo->setAttribute(
        PDO::ATTR_DEFAULT_FETCH_MODE,
        PDO::FETCH_ASSOC
    );

    $pdo->setAttribute(
        PDO::ATTR_EMULATE_PREPARES,
        false
    );

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(500);

    header("Content-Type: application/json");

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);

    exit;
}