<?php
// view_log.php
$logFiles = [
    'utmify_log.txt' => 'Log UTMify',
    'debug_pix_log.txt' => 'Log Debug PIX',
    'logs/vision_webhook.log' => 'Log Webhook'
];

echo "<h1>Visualizador de Logs</h1>";

if (isset($_POST['clear'])) {
    foreach ($logFiles as $file => $name) {
        if (file_exists($file)) {
            file_put_contents($file, '');
        }
    }
    echo "<p style='color:green'>Logs limpos com sucesso!</p>";
}

foreach ($logFiles as $file => $name) {
    echo "<h2>$name ($file)</h2>";
    if (file_exists($file)) {
        $content = file_get_contents($file);
        if (empty($content)) {
            echo "<p><em>Arquivo vazio.</em></p>";
        } else {
            echo "<pre style='background:#f4f4f4; padding:10px; border:1px solid #ccc; max-height: 300px; overflow: auto;'>" . htmlspecialchars($content) . "</pre>";
        }
    } else {
        echo "<p style='color:red'>Arquivo não encontrado.</p>";
    }
    echo "<hr>";
}
?>

<br>
<form method='post'>
    <button type='submit' name='clear'
        style='padding:10px; background:red; color:white; border:none; cursor:pointer;'>Limpar Todos os Logs</button>
    <button type='button' onclick="window.location.reload()"
        style='padding:10px; background:blue; color:white; border:none; cursor:pointer;'>Atualizar Página</button>
</form>