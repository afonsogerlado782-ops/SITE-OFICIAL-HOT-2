<?php
// test_utmify_integration.php
// Simula o fluxo completo: Criação de Pedido (PIX) -> Webhook (Pago)

ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h1>Teste de Integração Utmify</h1>";
echo "<pre>";

// 1. Simular apipix.php (Criação do Pedido)
echo "<h2>1. Simulando Criação de Pedido (apipix.php)</h2>";

// Carregar helper
require_once __DIR__ . '/utmify_helper.php';

// Dados simulados
$transactionHash = 'TEST-' . time(); // Hash único
$planoAmount = 1990; // R$ 19,90

$orderData = [
    'transaction_hash' => $transactionHash,
    'status' => 'waiting_payment',
    'amount' => $planoAmount,
    'paymentMethod' => 'pix',
    'customer' => [
        'name' => 'Teste Bot',
        'email' => 'teste@utmifyonly.com',
        'phone' => '11999998888',
        'document' => '11122233344'
    ],
    'product' => [
        'id' => 'PROD-TESTE',
        'title' => 'Produto de Teste',
        'priceInCents' => $planoAmount
    ],
    'utm' => [
        'src' => 'teste-script',
        'utm_source' => 'source-teste',
        'utm_campaign' => 'campaign-teste'
    ],
    'createdAt' => date('Y-m-d H:i:s')
];

// Salvar Cache (Simulando apipix.php)
if (!is_dir(__DIR__ . '/orders'))
    mkdir(__DIR__ . '/orders');
file_put_contents(__DIR__ . '/orders/' . $transactionHash . '.json', json_encode($orderData));
echo "Order salvo em orders/$transactionHash.json\n";

// Enviar Waiting Payment
echo "Enviando 'waiting_payment'...\n";
$result = sendOrderToUtmify($orderData);
echo "Resultado: " . json_encode($result, JSON_PRETTY_PRINT) . "\n";

if (!$result['success']) {
    echo "FALHA ESTRUTURAL NO ENVIO. Cheque utmify_log.txt\n";
    exit;
}

echo "\n---------------------------------------------------\n";

// 2. Simular webhook.php (Confirmação de Pagamento)
echo "<h2>2. Simulando Webhook (webhook.php)</h2>";

// Ler do cache (como o webhook faz)
$orderFile = __DIR__ . '/orders/' . $transactionHash . '.json';
$cachedOrder = json_decode(file_get_contents($orderFile), true);

// Update status
$webhookData = [
    'transaction_hash' => $transactionHash,
    'status' => 'paid', // Mudou para PAGO
    'amount' => $cachedOrder['amount'],
    'customer' => $cachedOrder['customer'],
    'products' => isset($cachedOrder['product']) ? [$cachedOrder['product']] : [],
    'utm' => $cachedOrder['utm'],
    'createdAt' => $cachedOrder['createdAt'], // Mantém data original
    'paymentMethod' => 'pix'
];

echo "Enviando 'paid'...\n";
$resultWebhook = sendOrderToUtmify($webhookData);
echo "Resultado Webhook: " . json_encode($resultWebhook, JSON_PRETTY_PRINT) . "\n";

echo "\n---------------------------------------------------\n";
echo "<h2>3. Verificando Log Local</h2>";
$logContent = file_get_contents(__DIR__ . '/utmify_log.txt');
// Pegar as ultimas linhas
$lines = explode("\n", $logContent);
$lastLines = array_slice($lines, -20);
echo implode("\n", $lastLines);

echo "</pre>";
?>