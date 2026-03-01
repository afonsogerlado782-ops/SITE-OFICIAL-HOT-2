<?php
$logFile = 'debug_pix_log.txt';
echo "<h1>Log de Debug PIX</h1>";
if (file_exists($logFile)) {
    echo "<pre style='background:#f4f4f4; padding:10px; border:1px solid #ccc;'>" . htmlspecialchars(file_get_contents($logFile)) . "</pre>";
    echo "<br><br><form method='post'><button type='submit' name='clear'>Limpar Log</button></form>";
    if (isset($_POST['clear'])) {
        file_put_contents($logFile, '');
        echo "<script>window.location.href = window.location.href;</script>";
    }
} else {
    echo "<h3>Nenhum arquivo de log encontrado ($logFile)</h3>";
    echo "<p>Certifique-se de que o apipix.php foi executado após a atualização.</p>";
}
?>