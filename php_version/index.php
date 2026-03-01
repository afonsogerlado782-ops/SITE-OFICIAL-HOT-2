<?php
// Configuração de exibição de erros (desativar em produção)
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Função simples para carregar variáveis de ambiente do arquivo .env
function loadEnv($path)
{
    if (!file_exists($path)) {
        return;
    }
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) {
            continue;
        }
        list($name, $value) = explode('=', $line, 2);
        $name = trim($name);
        $value = trim($value);
        if (!array_key_exists($name, $_SERVER) && !array_key_exists($name, $_ENV)) {
            putenv(sprintf('%s=%s', $name, $value));
            $_ENV[$name] = $value;
            $_SERVER[$name] = $value;
        }
    }
}

// Carrega o .env da raiz (ajuste o caminho conforme necessário)
loadEnv(__DIR__ . '/../.env');

// Configuração do CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, lemontech-gateway-publickey, lemontech-gateway-secretkey");

// Responde a requisições OPTIONS (pre-flight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Define o tipo de conteúdo da resposta como JSON
header('Content-Type: application/json');

// Roteamento simples
$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Rota: POST /api/pix
// Se você usar o servidor embutido do PHP: php -S localhost:3000
if ($_SERVER['REQUEST_METHOD'] === 'POST' && (strpos($requestUri, '/api/pix') !== false || $requestUri === '/')) {
    // Encaminha para o script dedicado
    require __DIR__ . '/apipix.php';
} else {
    // Rota não encontrada
    http_response_code(404);
    echo json_encode(['error' => 'Rota não encontrada', 'uri' => $requestUri]);
}
?>