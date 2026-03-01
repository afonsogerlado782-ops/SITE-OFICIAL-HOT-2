<?php
$API_TOKEN = 'kIlnZSTGBCUOQlbrAveA1M0AM1Kw8sXDnZlBnGyu3W8CKckZCq1OTAasdLhM';
$BASE_URL = 'https://api.sigmapay.com.br/api/public/v1';

function makeRequest($endpoint, $token)
{
    $url = $endpoint . '?api_token=' . $token;
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Accept: application/json']);
    $response = curl_exec($ch);
    $info = curl_getinfo($ch);
    curl_close($ch);
    return ['code' => $info['http_code'], 'body' => json_decode($response, true)];
}

echo "--- LISTANDO PRODUTOS ---\n";
$res = makeRequest($BASE_URL . '/products', $API_TOKEN);
print_r($res);

if ($res['code'] == 200 && !empty($res['body']['data'])) {
    foreach ($res['body']['data'] as $product) {
        $productHash = $product['hash'];
        echo "\n--- OFERTAS PARA O PRODUTO: {$product['title']} ($productHash) ---\n";
        $offersRes = makeRequest($BASE_URL . "/products/$productHash/offers", $API_TOKEN);
        print_r($offersRes);
    }
}
?>