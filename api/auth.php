<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Metoda není povolena']);
    exit;
}

// Načtení a validace vstupu
$raw = file_get_contents('php://input');
$input = json_decode($raw, true);

if (!$input || !isset($input['username']) || !isset($input['password'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Chybný požadavek']);
    exit;
}

// Sanitizace vstupu
$username = trim(strip_tags($input['username']));
$password = $input['password'];

// Omezení délky vstupu
if (strlen($username) > 100 || strlen($password) > 200) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Příliš dlouhý vstup']);
    exit;
}

// Ověření přihlašovacích údajů
if ($username === ADMIN_USERNAME && password_verify($password, ADMIN_PASSWORD_HASH)) {
    $expiry = time() + TOKEN_EXPIRY;
    $payload = base64_encode(json_encode(['exp' => $expiry, 'user' => $username]));
    $signature = hash_hmac('sha256', $payload, AUTH_SECRET);
    $token = $payload . '.' . $signature;

    echo json_encode([
        'success' => true,
        'token' => $token,
        'expiresIn' => TOKEN_EXPIRY
    ]);
} else {
    // Zpoždění proti brute-force útoku
    sleep(1);
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Neplatné přihlašovací údaje']);
}
