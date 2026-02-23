<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

// Soubor pro cache recenzí (24 hodin)
$cacheFile = __DIR__ . '/reviews_cache.json';
$cacheExpiry = 86400;

// Vrátit cache pokud je čerstvá
if (file_exists($cacheFile) && (time() - filemtime($cacheFile)) < $cacheExpiry) {
    readfile($cacheFile);
    exit;
}

// Hledání místa a načtení recenzí přes Google Places API (New)
$url = 'https://places.googleapis.com/v1/places:searchText';
$postData = json_encode([
    'textQuery' => GOOGLE_PLACE_QUERY,
    'languageCode' => 'cs'
]);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $postData,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'X-Goog-Api-Key: ' . GOOGLE_API_KEY,
        'X-Goog-FieldMask: places.id,places.displayName,places.reviews,places.rating,places.userRatingCount'
    ],
    CURLOPT_TIMEOUT => 10
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($httpCode !== 200 || !$response) {
    // Pokud selže API, vrátit cache nebo prázdné recenze
    if (file_exists($cacheFile)) {
        readfile($cacheFile);
    } else {
        echo json_encode([
            'reviews' => [],
            'rating' => 0,
            'totalReviews' => 0,
            'error' => 'Nepodařilo se načíst recenze z Google'
        ]);
    }
    exit;
}

$result = json_decode($response, true);
$reviews = [];
$rating = 0;
$totalReviews = 0;

if (isset($result['places'][0])) {
    $place = $result['places'][0];
    $rating = $place['rating'] ?? 0;
    $totalReviews = $place['userRatingCount'] ?? 0;

    if (isset($place['reviews'])) {
        foreach ($place['reviews'] as $review) {
            $reviews[] = [
                'name' => $review['authorAttribution']['displayName'] ?? 'Anonym',
                'rating' => $review['rating'] ?? 5,
                'text' => $review['text']['text'] ?? '',
                'time' => $review['relativePublishTimeDescription'] ?? '',
                'photo' => $review['authorAttribution']['photoUri'] ?? ''
            ];
        }
    }
}

$output = json_encode([
    'reviews' => $reviews,
    'rating' => $rating,
    'totalReviews' => $totalReviews
], JSON_UNESCAPED_UNICODE);

// Uložit do cache
file_put_contents($cacheFile, $output);

echo $output;
