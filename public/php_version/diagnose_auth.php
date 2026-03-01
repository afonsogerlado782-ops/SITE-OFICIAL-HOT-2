<?php
// Tradução do diagnose-auth.js para PHP
// Ferramenta de Brute Force para descobrir headers corretos

ini_set('display_errors', 0);
error_reporting(E_ALL);

function loadEnv($path) {
    if (!file_exists($path)) return;
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        list($name, $value) = explode('=', $line, 2);
        putenv(sprintf('%s=%s', trim($name), trim($value)));
    }
}

loadEnv(__DIR__ . '/../.env');

$MONETRIX_URL = getenv('MONETRIX_URL') ?: 'https://back-monetrix.onrender.com/api/v1/direct/payment';
$PUBLIC_KEY = getenv('MONETRIX_PUBLIC_KEY') ?: 'pk_8UP3nLhqIuHaWK65Ph6PlOEF33QkVWoFrY8sPP5PDab0wY1B';
$SECRET_KEY = getenv('MONETRIX_SECRET_KEY') ?: 'sdtN4Jvo4U_0yIJmAPJDTJOR7OoB43PlQqsSVYGmC17YjO';

$payload = [
    'amount' => 100, // 1 real
    'paymentMethod' => 'pix',
    'description' => 'Teste de Diagnostico',
    'customer' => [
        'name' => 'Teste Diagnostico',
        'email' => 'teste@exemplo.com',
        'phone' => '11999999999',
        'document' => [
            'number' => '12345678909',
            'type' => 'cpf'
        ]
    ]
];

function testAuth($name, $headers) {
    global $MONETRIX_URL, $payload;
    echo "\n--- Testando Auth: $name ---\n";

    $ch = curl_init($MONETRIX_URL);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    
    // Converte headers associativos para array de strings do cURL
    $curlHeaders = [];
    foreach ($headers as $key => $value) {
        $curlHeaders[] = "$key: $value";
    }
    curl_setopt($ch, CURLOPT_HTTPHEADER, $curlHeaders);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    if ($curlError) {
        echo "❌ FALHA (Erro Rede): $curlError\n";
        return false;
    }

    if ($httpCode >= 200 && $httpCode < 300) {
        echo "✅ SUCESSO! Status: $httpCode\n";
        echo "Dados: " . substr($response, 0, 200) . "...\n";
        return true;
    } else {
        echo "❌ FALHA. Status: $httpCode\n";
        $data = json_decode($response, true);
        if ($data) {
            echo "Resposta de Erro: " . json_encode($data, JSON_PRETTY_PRINT) . "\n";
        } else {
            echo "Resposta Raw: $response\n";
        }
        return false;
    }
}

echo "URL Alvo: $MONETRIX_URL\n";
echo "Public Key: $PUBLIC_KEY\n";
echo "Secret Key: " . substr($SECRET_KEY, 0, 5) . "...\n";

// 1. Headers Lemontech (Atual)
testAuth('Lemontech Headers', [
    'Content-Type' => 'application/json',
    'lemontech-gateway-publickey' => $PUBLIC_KEY,
    'lemontech-gateway-secretkey' => $SECRET_KEY
]);

// 2. Basic Auth
$authString = base64_encode("$PUBLIC_KEY:$SECRET_KEY");
testAuth('Basic Auth (Public:Secret)', [
    'Content-Type' => 'application/json',
    'Authorization' => "Basic $authString"
]);

// 3. Bearer Token (Secret)
testAuth('Bearer Token (Secret)', [
    'Content-Type' => 'application/json',
    'Authorization' => "Bearer $SECRET_KEY"
]);

// 4. x-api-key
testAuth('x-api-key', [
    'Content-Type' => 'application/json',
    'x-api-key' => $SECRET_KEY
]);

?>
