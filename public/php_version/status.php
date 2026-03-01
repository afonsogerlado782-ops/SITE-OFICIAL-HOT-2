<?php
// Configurações de erro
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Configuração do CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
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

// --- CONFIGURAÇÃO SIGMAPAY (GOAT PAY) ---
$API_TOKEN = getenv('SIGMAPAY_API_TOKEN') ?: 'kIlnZSTGBCUOQlbrAveA1M0AM1Kw8sXDnZlBnGyu3W8CKckZCq1OTAasdLhM';
$API_URL = 'https://api.sigmapay.com.br/api/public/v1/transactions';

// Captura o hash da transação
$transactionHash = $_GET['transaction_hash'] ?? '';

if (empty($transactionHash)) {
    http_response_code(400);
    echo json_encode(['error' => 'Hash da transação não fornecido']);
    exit;
}

// Tenta consultar a API Vision (GET /transactions/{hash} ou GET /transactions?hash={hash})
// A maioria das APIs REST usa GET /endpoint/{id}
$url = $API_URL . '/' . $transactionHash . '?api_token=' . $API_TOKEN;

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Accept: application/json',
    'Content-Type: application/json'
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    // Falha na conexão, retorna pendente por segurança
    echo json_encode(['status' => 'pending', 'error' => $curlError]);
    exit;
}

$data = json_decode($response, true);

// Verifica status na resposta
// O formato da resposta depende da API da Vision. Assumindo que retorna 'status' ou 'data.status'
$status = 'pending';

if ($httpCode >= 200 && $httpCode < 300) {
    if (isset($data['status'])) {
        $status = $data['status'];
    } elseif (isset($data['data']['status'])) {
        $status = $data['data']['status'];
    }

    // Mapeia status da Vision para 'paid' se necessário
    // Exemplo: 'approved', 'completed', 'paid' -> 'paid'
    if (in_array(strtolower($status), ['paid', 'approved', 'completed', 'pago'])) {
        $status = 'paid';

        // --- INTEGRACAO UTMIFY (PAID) ---
        require_once __DIR__ . '/utmify_helper.php';
        $UTMIFY_TOKEN = 'SEU_TOKEN_UTMIFY_AQUI';

        // Verifica se já enviou para não duplicar (Lock file)
        $lockFile = __DIR__ . '/orders/' . $transactionHash . '.paid';
        $orderFile = __DIR__ . '/orders/' . $transactionHash . '.json';

        if ($UTMIFY_TOKEN !== 'SEU_TOKEN_UTMIFY_AQUI' && !file_exists($lockFile) && file_exists($orderFile)) {
            try {
                $orderData = json_decode(file_get_contents($orderFile), true);
                if ($orderData) {
                    $utmify = new UtmifyHelper($UTMIFY_TOKEN);

                    // Reconstroi payload
                    $payloadUtmify = $utmify->formatPayload(
                        $transactionHash,
                        'paid',
                        $orderData['customer'],
                        $orderData['product'],
                        $orderData['amount'],
                        $orderData['utm']
                    );

                    $res = $utmify->sendOrder($payloadUtmify);

                    if ($res['success']) {
                        file_put_contents($lockFile, date('Y-m-d H:i:s')); // Cria lock
                        // logDebug("Evento paid enviado para Utmify."); // Se tiver função de log
                    }
                }
            } catch (Exception $e) {
                // Silencioso
            }
        }
    }
} else {
    // Se a consulta falhar (ex: 404), assume pendente ou erro
    // Pode ser que a transação ainda não tenha propagado
}

echo json_encode(['status' => $status, 'original' => $data]);
?>