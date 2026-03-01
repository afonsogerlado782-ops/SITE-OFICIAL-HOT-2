<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
error_reporting(E_ALL);

$results = [
    'php_version' => phpversion(),
    'utmify_helper_exists' => file_exists(__DIR__ . '/utmify_helper.php'),
    'utmify_helper_readable' => is_readable(__DIR__ . '/utmify_helper.php'),
    'orders_dir_exists' => is_dir(__DIR__ . '/orders'),
    'orders_dir_writable' => is_writable(__DIR__ . '/orders'),
    'current_dir' => __DIR__,
    'required_file_path' => __DIR__ . '/utmify_helper.php'
];

try {
    if ($results['utmify_helper_exists']) {
        require_once __DIR__ . '/utmify_helper.php';
        $results['utmify_helper_included'] = true;
        $results['class_exists'] = class_exists('UtmifyHelper');
    } else {
        $results['utmify_helper_included'] = false;
    }
} catch (Throwable $e) {
    $results['include_error'] = $e->getMessage();
}

echo json_encode($results, JSON_PRETTY_PRINT);
?>