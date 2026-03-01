<?php
// webhook.php - Recebe notificações da VisionPayments e atualiza a UTMify

// Configurações
ini_set('display_errors', 0);
error_reporting(E_ALL & ~E_NOTICE); // Evitar notices

// Headers CORS e JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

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

// Define diretório base se precisar
$baseDir = __DIR__;

// Helper function para logging
if (!function_exists('logWebhook')) {
    function logWebhook($msg)
    {
        $entry = date('Y-m-d H:i:s') . " - " . $msg . "\n";
        $dir = __DIR__ . '/logs';
        if (!is_dir($dir)) {
            @mkdir($dir, 0777, true);
        }
        @file_put_contents($dir . '/sigmapay_webhook.log', $entry, FILE_APPEND);
    }
}

logWebhook("Iniciando processamento de webhook " . $_SERVER['REMOTE_ADDR']);

// 1. Capturar payload
$inputJSON = file_get_contents('php://input');
logWebhook("Payload recebido: " . $inputJSON);

$data = json_decode($inputJSON, true);

if (!$data && !empty($_POST)) {
    $data = $_POST;
    logWebhook("Payload via POST: " . json_encode($_POST));
}

if (!$data) {
    logWebhook("Payload vazio ou inválido.");
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Empty payload"]);
    exit;
}

// 2. Extrair dados principais (hash e status)
// Tenta vários campos possíveis dependendo da version da API Vision
$transactionHash = $data['hash'] ?? $data['transaction_hash'] ?? $data['id'] ?? null;
$statusVision = $data['payment_status'] ?? $data['status'] ?? null;

if (!$transactionHash) {
    logWebhook("ERRO: Transaction Hash não encontrado no payload.");
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Missing transaction hash"]);
    exit;
}

if (!$statusVision) {
    logWebhook("AVISO: Status não encontrado no payload. Hash: $transactionHash");
    // Pode ser um webhook de outro tipo, ex: criação
    echo json_encode(["status" => "ignored", "message" => "No status update"]);
    exit;
}

logWebhook("Processando Hash: $transactionHash - Status SIGMApay: $statusVision");

// 3. Mapeamento de Status SIGMApay -> UTMify
$statusUtmify = null;
$s = strtolower((string) $statusVision);

// Normalização de status
if (in_array($s, ['paid', 'approved', 'completed', 'pago'])) {
    $statusUtmify = 'paid';
} elseif (in_array($s, ['refused', 'failed', 'canceled', 'expired', 'recusado', 'expirado'])) {
    $statusUtmify = 'refused';
} elseif (in_array($s, ['refunded', 'reembolsado'])) {
    $statusUtmify = 'refunded';
} elseif (in_array($s, ['chargedback', 'chargeback'])) {
    $statusUtmify = 'chargedback';
} else {
    logWebhook("Status ignorado ou desconhecido: $s");
    echo json_encode(["status" => "ignored", "original_status" => $s]);
    exit;
}

// 4. Recuperar dados do pedido original (Order Cache)
// Busca no diretório de ordens criado pelo apipix.php
$orderFile = __DIR__ . '/orders/' . $transactionHash . '.json';

if (!file_exists($orderFile)) {
    // Tenta esperar um pouco caso o webhook chegue antes do arquivo ser escrito (raro mas possível)
    sleep(1);
    if (!file_exists($orderFile)) {
        logWebhook("ERRO: Pedido local não encontrado para hash: $transactionHash");
        http_response_code(404);
        echo json_encode(["status" => "error", "message" => "Order not found locally"]);
        exit;
    }
}

$fileContent = file_get_contents($orderFile);
$orderData = json_decode($fileContent, true);

if (!$orderData) {
    logWebhook("ERRO: Falha ao ler/parsear arquivo de pedido: $orderFile");
    http_response_code(500);
    exit;
}

// 5. Enviar atualização para UTMify
// 5. Enviar atualização para UTMify
require_once __DIR__ . '/utmify_helper.php';

try {
    // Mesclar dados do cache com os dados novos do webhook (status atualizado)
    $webhookData = [
        'transaction_hash' => $transactionHash,
        'status' => $statusUtmify,
        // Manter dados originais do pedido
        'amount' => $orderData['amount'] ?? 0,
        'customer' => $orderData['customer'] ?? [],
        'products' => isset($orderData['product']) ? [$orderData['product']] : ($orderData['products'] ?? []),
        'utm' => $orderData['utm'] ?? [],
        'createdAt' => $orderData['createdAt'] ?? date('Y-m-d H:i:s'),
        'paymentMethod' => 'pix' // Assumindo PIX pois é webhook da SIGMApay Pix
    ];

    $result = sendOrderToUtmify($webhookData);

    if ($result['success']) {
        logWebhook("SUCESSO: Status $statusUtmify enviado para UTMify. Hash: $transactionHash");

        // Atualizar cache com novo status para histórico
        $orderData['last_status'] = $statusUtmify;
        $orderData['updated_at'] = date('Y-m-d H:i:s');
        @file_put_contents($orderFile, json_encode($orderData));

        echo json_encode(["status" => "success", "utmify_response" => $result['response']]);
    } else {
        logWebhook("FALHA UTMify: " . json_encode($result));
        http_response_code(502);
        echo json_encode(["status" => "error_utmify", "details" => $result]);
    }

} catch (Exception $e) {
    logWebhook("Exceção no processamento: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["status" => "exception", "message" => $e->getMessage()]);
}
?>