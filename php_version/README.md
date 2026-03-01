# API Pix (Versão PHP)

Esta é a versão em PHP da API de integração com a Monetrix.

## Estrutura

- `index.php`: Arquivo principal que contém toda a lógica da API (leitura de .env, rotas, integração Pix).
- `apipix.php`: Script de teste standalone (tradução do JS original).
- `test_pix.php`: Script de teste alternativo usando a lógica do servidor.

## Como rodar

### Opção 1: Servidor Embutido do PHP (Local)

Se você tiver o PHP instalado na sua máquina, pode rodar diretamente na pasta `php_version`:

```bash
cd php_version
php -S localhost:3000
```

A API estará acessível em: `http://localhost:3000/api/pix`.

### Opção 2: Servidor Web (Apache/Nginx/XAMPP)

1. Copie a pasta `php_version` para o diretório público do seu servidor.
2. Certifique-se de que o arquivo `.env` esteja acessível.
