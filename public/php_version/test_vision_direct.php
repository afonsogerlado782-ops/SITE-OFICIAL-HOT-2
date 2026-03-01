<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
header('Content-Type: text/html; charset=utf-8');

// Configs
$API_TOKEN = 'aPzgNYDrRaoQtf2Sc0Xkt02cogXvSLkIgcKYOxuude2LpXTuHKyZqj7lsGzJ';
$API_URL = 'https://api.visionpayments.com.br/api/public/v1/transactions';

echo "<h1>Teste Direto Vision Payments</h1>";
echo "<p>URL: $API_URL</p>";

// Payload de Teste
$payload = [
    "amount" => 1990,
    "offer_hash" => "HASH_1_MES", // Verifique se este hash existe na sua conta Vision
    "payment_method" => "pix",
    "customer" => [
        "name" => "Teste Debug",
        "email" => "debug@teste.com",
        "phone_number" => "11999999999",
        "document" => "08852175350"
    ],
    "cart" => [
        [
            "product_hash" => "PRODUCT_1_MES",
            "title" => "Plano Teste",
            "price" => 1990,
            "quantity" => 1,
            "operation_type" => 1,
            "tangible" => false
        ]
    ],
    "installments" => 1,
    "transaction_origin" => "api"
];

echo "<p>Enviando requisição...</p>";

$ch = curl_init($API_URL . '?api_token=' . $API_TOKEN);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

echo "<h3>Status HTTP: $httpCode</h3>";

if ($error) {
    echo "<h2>❌ Erro de Conexão:</h2><p>$error</p>";
} else {
    echo "<h2>Resposta da API (RAW):</h2>";
    echo "<textarea style='width:100%; height:300px; background:#f0f0f0; border:1px solid #999; padding:10px;'>" . htmlspecialchars($response) . "</textarea>";

    $json = json_decode($response, true);
    if ($json) {
        echo "<h3>Análise Rápida:</h3>";
        echo "<ul>";
        // Lista chaves encontradas para ajudar
        echo "<li><strong>Chaves no JSON:</strong> " . implode(', ', array_keys($json)) . "</li>";

        if (isset($json['data'])) {
            echo "<li><strong>Chaves em 'data':</strong> " . implode(', ', array_keys($json['data'])) . "</li>";
        }

        echo "</ul>";
    } else {
        echo "<p style='color:red'>Não foi possível ler o JSON (ou resposta veio vazia).</p>";
    }
}
?>