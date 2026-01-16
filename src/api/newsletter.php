<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header("Content-Type: application/json");
//header("Access-Control-Allow-Origin: http://localhost:5173"); // Vite dev
// For production, replace with your domain:
// header("Access-Control-Allow-Origin: https://yourdomain.com");
//header("Access-Control-Allow-Methods: POST");
//header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$email = trim($input['email'] ?? '');

// Validate email
if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["error" => "Please provide a valid email"]);
    exit;
}

// Optional: basic spam prevention (block disposable emails)
$disposable_domains = ['tempmail.com', '10minutemail.com', 'guerrillamail.com'];
$domain = substr(strrchr($email, "@"), 1);
if (in_array($domain, $disposable_domains)) {
    http_response_code(400);
    echo json_encode(["error" => "Disposable emails not allowed"]);
    exit;
}

// Database config
$host = 'localhost';
$db   = 'ananasa_db';       
$user = 'root';             // ← update for production!
$pass = '';                 // ← update for production!
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    // Check if already subscribed
    $stmt = $pdo->prepare("SELECT id FROM subscribers WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(["success" => true]); // Silently succeed (common practice)
        exit;
    }

    // Insert new subscriber
    $stmt = $pdo->prepare("INSERT INTO subscribers (email) VALUES (?)");
    $stmt->execute([$email]);

    echo json_encode(["success" => true]);

} catch (PDOException $e) {
    error_log("DB Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["error" => "Failed to subscribe"]);
}
?>