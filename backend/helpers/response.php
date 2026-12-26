<?php

header("Content-Type: application/json; charset=UTF-8");

$allowedOrigins = [
    "http://localhost:3000"
];

// Load additional allowed origins for deployment
$corsConfig = __DIR__ . "/../config/cors.local.php";

if (file_exists($corsConfig)) {
    $allowedOrigins = array_merge(
        $allowedOrigins,
        require $corsConfig
    );
}

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

header("Vary: Origin");

if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: " . $origin);
}

header("Access-Control-Allow-Methods: GET, OPTIONS");

header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function sendResponse($data, $message = "Success", $statusCode = 200)
{
    http_response_code($statusCode);

    echo json_encode([
        "success" => true,
        "message" => $message,
        "data" => $data
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

function sendError($message, $statusCode = 400)
{
    http_response_code($statusCode);

    echo json_encode([
        "success" => false,
        "message" => $message,
        "data" => null
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError("Method not allowed", 405);
}