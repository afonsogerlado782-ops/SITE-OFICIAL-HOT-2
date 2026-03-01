<?php
// Configurações de erro para DEBUG
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: text/html'); // Exibe formatado como HTML

// --- CONFIGURAÇÃO VISION PAYMENTS ---
$API_TOKEN = 'aPzgNYDrRaoQtf2Sc0Xkt02cogXvSLkIgcKYOxuude2LpXTuHKyZqj7lsGzJ';
$API_URL = 'https://api.visionpayments.com.br/api/public/v1/transactions';

// Dados de TESTE fixos
$payload = [
    "amount" => 1990, // R$ 19,90
    "offer_hash" => "HASH_1_MES",
    "payment_method" => "pix",
    "customer" => [
        "name" => "Teste Diagnostico",
        "email" => "teste@diagnostico.com",
        "phone_number" => "11999999999",
        "document" => "14749930601"
    ],
    "cart" => [
        [
            "product_hash" => "PRODUCT_1_MES",
            "title" => "Plano Teste Debug",
            "price" => 1990,
            "quantity" => 1,
            "operation_type" => 1,
            "tangible" => false
        ]
    ],
    "installments" => 1,
    "transaction_origin" => "api"
];

echo "<h1>Diagnóstico de PIX</h1>";
echo "<p>Testando conexão com VisionPayments...</p>";

// URL com Token
$requestUrl = $API_URL . '?api_token=' . $API_TOKEN;

// Execução cURL
$ch = curl_init($requestUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Accept: application/json',
    'Content-Type: application/json'
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Desativa verificação SSL temporariamente para debug

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);

curl_close($ch);

if ($curlError) {
    echo "<h2>❌ ERRO DE CONEXÃO cURL</h2>";
    echo "<pre>" . $curlError . "</pre>";
    exit;
}

echo "<h2>Status HTTP: $httpCode</h2>";

echo "<h3>Resposta Bruta (JSON):</h3>";
echo "<textarea style='width:100%; height:300px;'>" . $response . "</textarea>";

$data = json_decode($response, true);

if ($data) {
    echo "<h3>Dados Decodificados:</h3>";
    echo "<pre>";
    print_r($data);
    echo "</pre>";

    // Verificando campos específicos
    echo "<h3>Verificação de Campos Importantes:</h3>";
    $pixCode = $data['pix']['pix_qr_code'] ?? $data['pix']['qrcode'] ?? $data['pix_qr_code'] ?? $data['pix_code'] ?? 'NÃO ENCONTRADO';
    $qrCodeImage = $data['pix']['qr_code_base64'] ?? $data['qr_code_base64'] ?? 'NÃO ENCONTRADO';

    echo "<ul>";
    echo "<li><strong>PIX Copia e Cola (código):</strong> " . substr($pixCode, 0, 20) . "...</li>";
    echo "<li><strong>QR Code (imagem base64):</strong> " . substr($qrCodeImage, 0, 20) . "...</li>";
    echo "</ul>";
} else {
    echo "<h2>❌ FALHA AO DECODIFICAR JSON</h2>";
}
?>