<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Metoda není povolena']);
    exit;
}

// === Validace tokenu ===
$authHeader = '';
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
} elseif (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
    $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
} elseif (function_exists('apache_request_headers')) {
    $headers = apache_request_headers();
    $authHeader = $headers['Authorization'] ?? '';
}

$token = str_replace('Bearer ', '', $authHeader);

if (empty($token)) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Chybí autorizace']);
    exit;
}

$parts = explode('.', $token);
if (count($parts) !== 2) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Neplatný token']);
    exit;
}

$expectedSig = hash_hmac('sha256', $parts[0], AUTH_SECRET);
if (!hash_equals($expectedSig, $parts[1])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Neplatný podpis']);
    exit;
}

$payload = json_decode(base64_decode($parts[0]), true);
if (!$payload || !isset($payload['exp']) || $payload['exp'] < time()) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Token vypršel']);
    exit;
}

// === Uložení dat ===
$raw = file_get_contents('php://input');
$input = json_decode($raw, true);

if (!$input || !isset($input['data'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Chybná data']);
    exit;
}

$data = $input['data'];

// Validace struktury
$requiredKeys = ['siteConfig', 'services', 'openingHours', 'aboutContent', 'stats', 'images'];
foreach ($requiredKeys as $key) {
    if (!isset($data[$key])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => "Chybí povinný klíč: $key"]);
        exit;
    }
}

// Rekurzivní sanitizace řetězců
function sanitizeData($item) {
    if (is_string($item)) {
        $item = strip_tags($item);
        $item = htmlspecialchars_decode(htmlspecialchars($item, ENT_QUOTES, 'UTF-8'), ENT_QUOTES);
        return $item;
    }
    if (is_array($item)) {
        return array_map('sanitizeData', $item);
    }
    return $item;
}

$data = sanitizeData($data);

// Uložení do souboru
$json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if ($json === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Chyba při kódování JSON']);
    exit;
}

// Záloha aktuálního souboru
if (file_exists(DATA_FILE)) {
    copy(DATA_FILE, DATA_FILE . '.bak');
}

if (file_put_contents(DATA_FILE, $json, LOCK_EX) !== false) {
    echo json_encode(['success' => true, 'message' => 'Data úspěšně uložena']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Chyba při zápisu souboru. Zkontrolujte oprávnění.']);
}
