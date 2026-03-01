// Script de teste para a Nova Integração VisionPayments
// Para rodar:
// 1. Inicie o servidor: php -S localhost:3000 (dentro da pasta php_version)
// 2. Em outro terminal: php test_pix.php

function criarPagamentoPix() {
$url = 'http://localhost/php_version/apipix.php'; // Ajuste conforme seu servidor local

// Dados do pagamento com o NOVO campo 'plan'
$dadosPagamento = [
'plan' => '1mes', // Testando plano de 1 Mês (R$ 19,90)
'name' => 'Cliente Teste Vision',
'email' => 'teste_vision@email.com',
'phone' => '11999999999',
'cpf' => '08852175350' // CPF válido para teste
];

// Inicializa cURL
$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($dadosPagamento));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
'Content-Type: application/json'
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

echo "Iniciando requisição para $url...\n";
echo "Payload: " . json_encode($dadosPagamento) . "\n\n";

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);

curl_close($ch);

if ($curlError) {
echo "❌ ERRO DE CONEXÃO: $curlError\n";
echo "💡 Dica: Verifique se o servidor PHP está rodando (php -S localhost:3000)\n";
return;
}

$data = json_decode($response, true);

if ($httpCode >= 200 && $httpCode < 300) { echo "✅ SUCESSO! Resposta da API:\n" ; print_r($data); if
    (isset($data['pix_copia_cola'])) { echo "\n📋 Pix Copia e Cola Recebido!\n" ; } } else {
    echo "❌ ERRO (HTTP $httpCode):\n" ; print_r($data); } } // Executa a função criarPagamentoPix(); ?>