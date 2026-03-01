<?php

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

// Configurações (Prioriza .env, depois fallback)
define('UTMIFY_API_TOKEN', getenv('UTMIFY_API_TOKEN') ?: '5hF9pBllhSmvGBaSiE7Y8mt6NW5D0a5uHkgL');
define('UTMIFY_API_URL', 'https://api.utmify.com.br/api-credentials/orders');

/**
 * Função central para enviar pedidos para a Utmify
 * Segue estritamente a documentação oficial
 */
function sendOrderToUtmify($orderData)
{
    // 1. Logs Iniciais
    $logFile = __DIR__ . '/utmify_log.txt';
    $logEntry = "--------------------------------------------------\n";
    $logEntry .= "Data: " . date('Y-m-d H:i:s') . "\n";
    $logEntry .= "Iniciando sendOrderToUtmify\n";

    // 2. Preparar dados
    $transactionHash = isset($orderData['transaction_hash']) ? (string) $orderData['transaction_hash'] : (isset($orderData['orderId']) ? (string) $orderData['orderId'] : null);

    if (!$transactionHash) {
        $logEntry .= "ERRO: Transaction Hash nao encontrado.\n";
        file_put_contents($logFile, $logEntry, FILE_APPEND);
        return ['success' => false, 'error' => 'Missing transaction hash'];
    }

    $status = $orderData['status'] ?? 'waiting_payment';
    $amountInCents = (int) ($orderData['amount'] ?? 0);

    // Garantir que paymentMethod seja um dos permitidos
    $paymentMethod = $orderData['paymentMethod'] ?? 'pix';
    // Mapeamento extra caso venha diferente
    if ($paymentMethod === 'credit')
        $paymentMethod = 'credit_card';

    $allowedMethods = ['credit_card', 'boleto', 'pix', 'paypal', 'free_price'];
    if (!in_array($paymentMethod, $allowedMethods)) {
        $paymentMethod = 'pix'; // Default seguro
    }

    // Datas
    // createdAt DEVE ser o original. Se não vier, usa agora (cuidado com reenvios)
    $createdAt = $orderData['createdAt'] ?? date('Y-m-d H:i:s');

    // approvedDate só se paid
    $approvedDate = null;
    if ($status === 'paid' || $status === 'approved') {
        $status = 'paid'; // Normalizar status para API
        $approvedDate = date('Y-m-d H:i:s');
    }

    // refundedAt só se refunded
    $refundedAt = null;
    if ($status === 'refunded') {
        $refundedAt = date('Y-m-d H:i:s');
    }

    // Customer
    $customerName = $orderData['customer']['name'] ?? 'Cliente Desconhecido';
    $customerEmail = $orderData['customer']['email'] ?? 'email@naoinformado.com';
    $customerPhone = $orderData['customer']['phone'] ?? $orderData['customer']['phone_number'] ?? '';
    // Limpar telefone
    $customerPhone = preg_replace('/\D/', '', $customerPhone);

    $customerDoc = $orderData['customer']['document'] ?? '';
    $customerDoc = preg_replace('/\D/', '', $customerDoc);

    $customer = [
        'name' => $customerName,
        'email' => $customerEmail,
        'phone' => $customerPhone,
        'document' => $customerDoc,
        'country' => 'BR',
        'ip' => $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1'
    ];

    // Products
    $productsPayload = [];
    // Prioridade: 'products' array
    if (!empty($orderData['products']) && is_array($orderData['products'])) {
        foreach ($orderData['products'] as $prod) {
            $productsPayload[] = [
                'id' => (string) ($prod['id'] ?? 'PROD-001'),
                'name' => $prod['name'] ?? $prod['title'] ?? 'Produto',
                'planId' => (string) ($prod['id'] ?? 'PLAN-001'), // Campo obrigatório
                'planName' => $prod['name'] ?? $prod['title'] ?? 'Plano Padrão', // Campo obrigatório
                'priceInCents' => (int) ($prod['priceInCents'] ?? $amountInCents),
                'quantity' => (int) ($prod['quantity'] ?? 1)
            ];
        }
    }
    // Fallback: 'product' object (single)
    elseif (!empty($orderData['product'])) {
        $productsPayload[] = [
            'id' => (string) ($orderData['product']['id'] ?? 'PROD-001'),
            'name' => $orderData['product']['title'] ?? 'Produto',
            'planId' => (string) ($orderData['product']['id'] ?? 'PLAN-001'), // Campo obrigatório
            'planName' => $orderData['product']['title'] ?? 'Plano Padrão', // Campo obrigatório
            'priceInCents' => $amountInCents,
            'quantity' => 1
        ];
    }
    // Fallback final
    else {
        $productsPayload[] = [
            'id' => 'DEFAULT',
            'name' => 'Produto Padrão',
            'planId' => 'DEFAULT',
            'planName' => 'Plano Padrão',
            'priceInCents' => $amountInCents,
            'quantity' => 1
        ];
    }

    // UTMs
    // Extração segura de nulls
    $utm = $orderData['utm'] ?? [];
    $trackingParameters = [
        'src' => $utm['src'] ?? null,
        'sck' => $utm['sck'] ?? null,
        'utm_source' => $utm['utm_source'] ?? null,
        'utm_campaign' => $utm['utm_campaign'] ?? null,
        'utm_medium' => $utm['utm_medium'] ?? null,
        'utm_content' => $utm['utm_content'] ?? null,
        'utm_term' => $utm['utm_term'] ?? null
    ];

    // Commission
    // Baseado no arquivo enviado: 3.99% de taxa
    $gatewayFee = (int) round($amountInCents * 0.0399);
    $userCommission = $amountInCents - $gatewayFee;

    // userCommissionInCents NUNCA pode ser 0 se houve lucro
    if ($userCommission <= 0 && $amountInCents > 0)
        $userCommission = 1;

    $commission = [
        'totalPriceInCents' => $amountInCents,
        'gatewayFeeInCents' => $gatewayFee,
        'userCommissionInCents' => $userCommission,
        'currency' => 'BRL'
    ];

    // Regra: currency somente se diferente de BRL
    if ($commission['currency'] === 'BRL') {
        unset($commission['currency']);
    }

    // Montar Payload Final
    $payload = [
        'orderId' => (string) $transactionHash,
        'platform' => 'VisionPay', // Atualizado conforme solicitado
        'paymentMethod' => $paymentMethod,
        'status' => $status,
        'createdAt' => $createdAt,
        'approvedDate' => $approvedDate,
        'refundedAt' => $refundedAt,
        'customer' => $customer,
        'products' => $productsPayload,
        'trackingParameters' => $trackingParameters,
        'commission' => $commission,
        'isTest' => false
    ];

    // Logging do Envio
    $payloadJson = json_encode($payload);
    $logEntry .= "Envio para Utmify (Order: $transactionHash, Status: $status)\n";
    $logEntry .= "Payload: " . $payloadJson . "\n";

    // 3. Enviar Request via cURL
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, UTMIFY_API_URL);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payloadJson);

    // HEADERS OBRIGATÓRIOS
    // "x-api-token": "..."
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'x-api-token: ' . UTMIFY_API_TOKEN
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    // 4. Validar Resposta e Logar
    $logEntry .= "HTTP Code: $httpCode\n";
    $logEntry .= "Response: $response\n";
    if ($curlError) {
        $logEntry .= "CURL Error: $curlError\n";
    }

    // Verificar erro específico de credencial
    $respJson = json_decode($response, true);
    if (isset($respJson['error']) && $respJson['error'] === 'API_CREDENTIAL_NOT_FOUND') {
        $logEntry .= "!!! CRITICAL ERROR: API_CREDENTIAL_NOT_FOUND - Verifique o Header x-api-token !!!\n";
    }

    file_put_contents($logFile, $logEntry, FILE_APPEND);

    return [
        'success' => ($httpCode >= 200 && $httpCode < 300),
        'response' => $respJson,
        'http_code' => $httpCode
    ];
}

class UtmifyHelper
{
    private $token;

    public function __construct($token)
    {
        $this->token = $token;
    }

    // Método de compatibilidade para manter o código antigo funcionando se necessário,
    // mas redirecionando para a nova função global otimizada.
    public function sendOrder($payload)
    {
        // Tenta adaptar o payload antigo para o formato esperado pela nova função
        // O payload antigo já vinha formatado, então podemos tentar extrair dele
        // ou simplesmente chamar a função global se o payload já for compatível.

        // A melhor abordagem aqui é usar a função global diretamente nos arquivos principais
        // e manter isso apenas como wrapper se necessário.

        // Para simplificar, vamos assumir que quem chama a classe UtmifyHelper
        // agora vai usar a função global sendOrderToUtmify diretamente.
        // Mas para evitar quebras, vamos tentar reconstruir um $orderData mínimo.

        $orderData = [
            'transaction_hash' => $payload['orderId'] ?? null,
            'status' => $payload['status'] ?? 'waiting_payment',
            'amount' => $payload['commission']['totalPriceInCents'] ?? 0,
            'customer' => $payload['customer'] ?? [],
            'products' => $payload['products'] ?? [],
            'utm' => $payload['trackingParameters'] ?? [],
            'createdAt' => $payload['createdAt'] ?? null
        ];

        return sendOrderToUtmify($orderData);
    }

    public function formatPayload($orderId, $status, $customer, $products, $amount, $utm, $extra = [])
    {
        // Deprecated: Logic moved to sendOrderToUtmify
        // Retornamos um array que será "re-convertido" no sendOrderWrapper acima
        return [
            'orderId' => $orderId,
            'status' => $status,
            'customer' => $customer,
            'products' => $products,
            'amount' => $amount, // This might need to be checked if cents or not in caller
            'trackingParameters' => $utm,
            'commission' => ['totalPriceInCents' => $amount],
            'createdAt' => $extra['createdAt'] ?? date('Y-m-d H:i:s')
        ];
    }
}
?>