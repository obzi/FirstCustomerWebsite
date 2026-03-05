<?php
// === ADMIN KONFIGURACE ===
// Změňte tyto hodnoty po nasazení!

define('ADMIN_USERNAME', 'admin');
// Bcrypt hash hesla "admin" - změňte přes admin panel nebo PHP:
// php -r "echo password_hash('vase_nove_heslo', PASSWORD_BCRYPT);"
define('ADMIN_PASSWORD_HASH', '$2b$10$s5LXxoMoKZHHjcS8Hak4ae/J6XfXAUyC5MGEr4dHyQ3aZcRVgy.06');

// Tajný klíč pro podpis tokenů - změňte na vlastní!
define('AUTH_SECRET', 'b8af2409965203f8c1fd4e1fca5069a3b8906c29f0be5236007368cc744ff896');

// Expirace tokenu v sekundách (1 hodina)
define('TOKEN_EXPIRY', 3600);

// Google Places API
define('GOOGLE_API_KEY', 'AIzaSyAVaxMoCAFeDarXzAOt_XJicBF58PZLskY');
define('GOOGLE_PLACE_QUERY', 'Marino Barber Shop Brno');

// Cesta k datovému souboru
define('DATA_FILE', realpath(__DIR__ . '/..') . '/data.json');
