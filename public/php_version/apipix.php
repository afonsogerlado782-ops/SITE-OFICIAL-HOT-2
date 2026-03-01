<?php
// apipix.php - Versão Consolidada VisionPayments
// Configurações de erro
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Configuração do CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido. Use POST.']);
    exit;
}

// Helper para carregar .env
if (!function_exists('loadEnv')) {
    function loadEnv($path)
    {
        if (!file_exists($path))
            return;
        $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            if (strpos(trim($line), '#') === 0)
                continue;
            if (strpos($line, '=') === false)
                continue;
            list($name, $value) = explode('=', $line, 2);
            putenv(sprintf('%s=%s', trim($name), trim($value)));
        }
    }
}
loadEnv(__DIR__ . '/../.env');

// --- CONFIGURAÇÃO VISION PAYMENTS ---
$API_TOKEN = getenv('VISION_API_TOKEN') ?: 'aPzgNYDrRaoQtf2Sc0Xkt02cogXvSLkIgcKYOxuude2LpXTuHKyZqj7lsGzJ';
$API_URL = 'https://api.visionpayments.com.br/api/public/v1/transactions';

// Definição dos Planos (Valores em centavos)
$PLANOS = [
    '1mes' => [
        'amount' => 1990, // R$ 19,90
        'title' => 'Plano 1 Mês',
        'offer_hash' => getenv('VISION_OFFER_1MES') ?: 'HASH_1_MES',
        'product_hash' => getenv('VISION_PRODUCT_1MES') ?: 'PRODUCT_1_MES'
    ],
    '3meses' => [
        'amount' => 2490, // R$ 24,90
        'title' => 'Plano 3 Meses',
        'offer_hash' => getenv('VISION_OFFER_3MESES') ?: 'HASH_3_MESES',
        'product_hash' => getenv('VISION_PRODUCT_3MESES') ?: 'PRODUCT_3_MESES'
    ],
    'vitalicio' => [
        'amount' => 4990, // R$ 49,90
        'title' => 'Plano Vitalício',
        'offer_hash' => getenv('VISION_OFFER_VITALICIO') ?: 'HASH_VITALICIO',
        'product_hash' => getenv('VISION_PRODUCT_VITALICIO') ?: 'PRODUCT_VITALICIO'
    ]
];

// --- LOG FUNCTION ---
function logDebug($msg)
{
    $entry = date('Y-m-d H:i:s') . " - " . $msg . "\n";
    file_put_contents('debug_pix_log.txt', $entry, FILE_APPEND);
}

logDebug("Iniciando requisição apipix.php (Vision)");

// Captura dados
$inputJSON = file_get_contents('php://input');
logDebug("Input Raw: " . $inputJSON);
$input = json_decode($inputJSON, true);

if (!$input) {
    $input = $_POST;
}

// Função para gerar CPF válido fallback
function gerarCpf()
{
    $n = array();
    for ($i = 0; $i < 9; $i++)
        $n[] = rand(0, 9);

    for ($j = 0; $j < 2; $j++) {
        $s = 0;
        for ($i = 0; $i < count($n); $i++)
            $s += $n[$i] * ((count($n) + 1) - $i);
        $d = 11 - ($s % 11);
        $n[] = ($d >= 10) ? 0 : $d;
    }
    return implode('', $n);
}

// Campos obrigatórios
$planKey = $input['plan'] ?? '';
$name = $input['name'] ?? $input['customer']['name'] ?? '';
$email = $input['email'] ?? $input['customer']['email'] ?? '';
$phone = $input['phone'] ?? $input['phone_number'] ?? $input['customer']['phone_number'] ?? '';
$cpf = $input['cpf'] ?? $input['document'] ?? $input['customer']['document'] ?? '';

if (empty($cpf)) {
    $cpf = gerarCpf();
    logDebug("CPF gerado automaticamente: $cpf");
}

if (empty($planKey) || empty($name) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode(['error' => 'Dados incompletos. Informe plan, name, email e phone.']);
    exit;
}

if (!array_key_exists($planKey, $PLANOS)) {
    http_response_code(400);
    echo json_encode(['error' => 'Plano inválido.']);
    exit;
}

$plano = $PLANOS[$planKey];
$cpfClean = preg_replace('/\D/', '', $cpf);
$phoneClean = preg_replace('/\D/', '', $phone);

// Payload Vision
$payload = [
    "amount" => $plano['amount'],
    "offer_hash" => $plano['offer_hash'],
    "payment_method" => "pix",
    "customer" => [
        "name" => $name,
        "email" => $email,
        "phone_number" => $phoneClean,
        "document" => $cpfClean
    ],
    "cart" => [
        [
            "product_hash" => $plano['product_hash'],
            "title" => $plano['title'],
            "price" => $plano['amount'],
            "quantity" => 1,
            "operation_type" => 1,
            "tangible" => false
        ]
    ],
    "installments" => 1,
    "transaction_origin" => "api"
];

$requestUrl = $API_URL . '?api_token=' . $API_TOKEN;

$ch = curl_init($requestUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Accept: application/json', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro de conexão com gateway.', 'details' => $curlError]);
    exit;
}

$data = json_decode($response, true);
logDebug("HTTP Code: $httpCode | Body: $response");

if ($httpCode >= 200 && $httpCode < 300) {
    $transactionHash = $data['hash'] ?? $data['transaction_hash'] ?? '';
    // Vision parsing
    $pixCode = $data['pix']['pix_qr_code'] ?? $data['pix_code'] ?? '';
    $qrCodeBase64 = $data['pix']['qr_code_base64'] ?? $data['qr_code_base64'] ?? '';

    // Fallback QR Image
    if (empty($qrCodeBase64) && !empty($pixCode)) {
        $qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=' . urlencode($pixCode);
        $imageData = @file_get_contents($qrApiUrl);
        if ($imageData) {
            $qrCodeBase64 = base64_encode($imageData);
        }
    }

    // Utmify Integration
    if (file_exists(__DIR__ . '/utmify_helper.php')) {
        require_once __DIR__ . '/utmify_helper.php';
        $orderData = [
            'transaction_hash' => $transactionHash,
            'status' => 'waiting_payment',
            'amount' => $plano['amount'],
            'customer' => ['name' => $name, 'email' => $email, 'phone' => $phoneClean, 'document' => $cpfClean],
            'product' => ['id' => $plano['product_hash'], 'title' => $plano['title']],
            'utm' => $input['utm'] ?? [],
            'createdAt' => date('Y-m-d H:i:s')
        ];

        try {
            if (function_exists('sendOrderToUtmify')) {
                sendOrderToUtmify($orderData);
            }
        } catch (Exception $e) {
            logDebug("Erro UTMify: " . $e->getMessage());
        }
    }

    echo json_encode([
        'success' => true,
        'transaction_hash' => $transactionHash,
        'pix_copia_cola' => $pixCode,
        'qr_code' => $qrCodeBase64,
        'status' => 'pending'
    ]);
} else {
    http_response_code($httpCode);
    echo json_encode([
        'error' => 'Erro ao processar pagamento.',
        'message' => $data['message'] ?? 'Erro na Vision.',
        'api_response' => $data
    ]);
}
?>