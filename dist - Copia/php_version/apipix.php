<?php
// Configurações de erro (desativar display_errors em produção para não quebrar JSON)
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

// --- CONFIGURAÇÃO VISION PAYMENTS ---
$API_TOKEN = 'aPzgNYDrRaoQtf2Sc0Xkt02cogXvSLkIgcKYOxuude2LpXTuHKyZqj7lsGzJ';
$API_URL = 'https://api.visionpayments.com.br/api/public/v1/transactions';

// Definição dos Planos (Valores em centavos)
$PLANOS = [
    '1mes' => [
        'amount' => 500, // R$ 5,00 (Mínimo exigido pela Vision)
        'title' => 'Plano 1 Mês',
        'offer_hash' => 'HASH_1_MES',
        'product_hash' => 'PRODUCT_1_MES'
    ],
    '3meses' => [
        'amount' => 2490, // R$ 24,90
        'title' => 'Plano 3 Meses',
        'offer_hash' => 'HASH_3_MESES',
        'product_hash' => 'PRODUCT_3_MESES'
    ],
    'vitalicio' => [
        'amount' => 4990, // R$ 49,90
        'title' => 'Plano Vitalício',
        'offer_hash' => 'HASH_VITALICIO',
        'product_hash' => 'PRODUCT_VITALICIO'
    ]
];

// --- PROCESSAMENTO DA REQUISIÇÃO ---

// --- LOG FUNCTION ---
function logDebug($msg)
{
    $entry = date('Y-m-d H:i:s') . " - " . $msg . "\n";
    file_put_contents('debug_pix_log.txt', $entry, FILE_APPEND);
}
// --------------------

logDebug("Iniciando requisição apipix.php");

// Captura dados (tenta JSON primeiro, depois POST form-data)
$inputJSON = file_get_contents('php://input');
logDebug("Input Raw: " . $inputJSON);
$input = json_decode($inputJSON, true);

if (!$input) {
    if (!empty($_POST)) {
        $input = $_POST;
        logDebug("Input from POST: " . json_encode($_POST));
    } else {
        $input = [];
        logDebug("Input vazio ou invalido");
    }
}


// Função para gerar CPF válido
function gerarCpf()
{
    $n1 = rand(0, 9);
    $n2 = rand(0, 9);
    $n3 = rand(0, 9);
    $n4 = rand(0, 9);
    $n5 = rand(0, 9);
    $n6 = rand(0, 9);
    $n7 = rand(0, 9);
    $n8 = rand(0, 9);
    $n9 = rand(0, 9);
    $d1 = $n9 * 2 + $n8 * 3 + $n7 * 4 + $n6 * 5 + $n5 * 6 + $n4 * 7 + $n3 * 8 + $n2 * 9 + $n1 * 10;
    $d1 = 11 - ($d1 % 11);
    $d1 = ($d1 >= 10) ? 0 : $d1;
    $d2 = $d1 * 2 + $n9 * 3 + $n8 * 4 + $n7 * 5 + $n6 * 6 + $n5 * 7 + $n4 * 8 + $n3 * 9 + $n2 * 10 + $n1 * 11;
    $d2 = 11 - ($d2 % 11);
    $d2 = ($d2 >= 10) ? 0 : $d2;
    return "" . $n1 . $n2 . $n3 . $n4 . $n5 . $n6 . $n7 . $n8 . $n9 . $d1 . $d2;
}

// Campos obrigatórios
$planKey = $input['plan'] ?? '';
$name = $input['name'] ?? $input['customer']['name'] ?? '';
$email = $input['email'] ?? $input['customer']['email'] ?? '';
$phone = $input['phone'] ?? $input['phone_number'] ?? $input['customer']['phone_number'] ?? '';

// CPF Generator Logic
$cpf = $input['cpf'] ?? $input['document'] ?? $input['customer']['document'] ?? '';
if (empty($cpf)) {
    $cpf = gerarCpf();
    logDebug("CPF não informado. Gerado automaticamente: " . $cpf);
}

// Validação básica (CPF removido da obrigatoriedade do input, pois geramos se faltar)
if (empty($planKey) || empty($name) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode(['error' => 'Dados incompletos. Informe plan, name, email e phone.']);
    exit;
}

// Seleção e validação do plano
if (!array_key_exists($planKey, $PLANOS)) {
    http_response_code(400);
    echo json_encode(['error' => 'Plano inválido ou não encontrado. use: 1mes, 3meses, vitalicio']);
    exit;
}

$planoSelecionado = $PLANOS[$planKey];

// Limpeza de dados
$cpfClean = preg_replace('/\D/', '', $cpf);
$phoneClean = preg_replace('/\D/', '', $phone);

// Montagem do Payload para VisionPayments
$payload = [
    "amount" => $planoSelecionado['amount'],
    "offer_hash" => $planoSelecionado['offer_hash'],
    "payment_method" => "pix",
    "customer" => [
        "name" => $name,
        "email" => $email,
        "phone_number" => $phoneClean,
        "document" => $cpfClean
    ],
    "cart" => [
        [
            "product_hash" => $planoSelecionado['product_hash'],
            "title" => $planoSelecionado['title'],
            "price" => $planoSelecionado['amount'],
            "quantity" => 1,
            "operation_type" => 1,
            "tangible" => false
        ]
    ],
    "installments" => 1,
    "transaction_origin" => "api"
    // "postback_url" => "https://seudominio.com/webhook" // Opcional
];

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

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);

curl_close($ch);

// --- TRATAMENTO DA RESPOSTA ---

if ($curlError) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro de conexão com gateway de pagamento.', 'details' => $curlError]);
    exit;
}

$data = json_decode($response, true);

logDebug("HTTP Code: " . $httpCode);
logDebug("Response Body: " . $response);


if ($httpCode >= 200 && $httpCode < 300) {
    // --- PARSING CORRETO BASEADO NO PRINT ---
    // Estrutura observada:
    // "hash": "..."
    // "pix": { "pix_qr_code": "...", "qr_code_base64": null }

    $transactionHash = $data['hash'] ?? $data['transaction_hash'] ?? '';

    // Pix Copia e Cola
    $pixCode = $data['pix']['pix_qr_code'] ?? $data['pix_code'] ?? $data['pix_copia_cola'] ?? '';

    // QR Code Imagem (Base64)
    $qrCodeBase64 = $data['pix']['qr_code_base64'] ?? $data['qr_code_base64'] ?? $data['qrcode'] ?? '';

    // --- FALLBACK PARA GERAR A IMAGEM SE VIER NULL ---
    if (empty($qrCodeBase64) && !empty($pixCode)) {
        // Usa uma API externa para gerar o QR Code a partir do texto do Pix
        $qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=' . urlencode($pixCode);
        $imageData = file_get_contents($qrApiUrl);
        if ($imageData) {
            $qrCodeBase64 = base64_encode($imageData);
            logDebug("QR Code gerado externamente com sucesso.");
        } else {
            logDebug("Falha ao gerar QR Code externamente.");
        }
    }

    $status = $data['payment_status'] ?? 'pending';

    // --- INTEGRACAO UTMIFY (WAITING PAYMENT) ---
    if (file_exists(__DIR__ . '/utmify_helper.php')) {
        require_once __DIR__ . '/utmify_helper.php';

        // Dados para envio
        $orderData = [
            'transaction_hash' => $transactionHash,
            'status' => 'waiting_payment',
            'amount' => $planoSelecionado['amount'], // Já em centavos
            'paymentMethod' => 'pix',
            'customer' => [
                'name' => $name,
                'email' => $email,
                'phone' => $phoneClean,
                'document' => $cpfClean
            ],
            'product' => [
                'id' => $planoSelecionado['product_hash'],
                'title' => $planoSelecionado['title'],
                'priceInCents' => $planoSelecionado['amount']
            ],
            'utm' => $input['utm'] ?? [],
            'createdAt' => date('Y-m-d H:i:s')
        ];

        // 1. Salvar Order Cache IMEDIATAMENTE antes de enviar
        $orderFile = __DIR__ . '/orders/' . $transactionHash . '.json';
        if (!is_dir(__DIR__ . '/orders')) {
            mkdir(__DIR__ . '/orders', 0777, true);
        }
        file_put_contents($orderFile, json_encode($orderData));
        logDebug("Order cache salvo em: $orderFile");

        // 2. Enviar para Utmify
        try {
            $utmResult = sendOrderToUtmify($orderData);
            logDebug("Envio UTMify (waiting_payment): " . ($utmResult['success'] ? 'SUCESSO' : 'FALHA'));
            if (!$utmResult['success']) {
                logDebug("Erro UTMify: " . json_encode($utmResult));
            }
        } catch (Exception $e) {
            logDebug("Exceção UTMify: " . $e->getMessage());
        }

    } else {
        logDebug("ALERTA: utmify_helper.php nao encontrado. Ignorando tracking.");
    }

    // Resposta formatada para o Frontend (PaymentModal.tsx)
    // O frontend espera:
    // 'pix_copia_cola' -> Texto do Pix
    // 'qr_code'        -> Imagem Base64 (Isso é confuso no frontend, mas é como está: qr_code: data.pix_copia_cola, qr_code_base64: data.qr_code)
    // ESPERA, corrigindo: 
    // Frontend PaymentModal.tsx:
    // qr_code: data.pix_copia_cola (TEXTO)
    // qr_code_base64: data.qr_code (IMAGEM)

    echo json_encode([
        'success' => true,
        'transaction_hash' => $transactionHash,
        'pix_copia_cola' => $pixCode,       // O Frontend mapeia isso para 'qr_code' (texto)
        'qr_code' => $qrCodeBase64,         // O Frontend mapeia isso para 'qr_code_base64' (imagem)
        'txid' => $transactionHash,
        'status' => $status,
        'raw_response' => $data
    ]);
} else {
    // Erro da API VisionPayments
    http_response_code($httpCode);
    echo json_encode([
        'error' => 'Erro ao processar pagamento.',
        'message' => $data['message'] ?? 'Erro desconhecido na operadora.',
        'api_response' => $data
    ]);
}
?>