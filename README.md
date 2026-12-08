# Videira Tech Hub

Catálogo de empresas de tecnologia de Videira e região, desenvolvido como projeto da A2. Visitantes podem consultar empresas, serviços e contatos. Usuários autenticados podem cadastrar, editar e excluir suas próprias empresas.

## Tecnologias

- Frontend em HTML, CSS e JavaScript, com layout responsivo.
- API REST em Node.js e Express.
- SQLite com better-sqlite3.
- Senhas com bcrypt, sessões com express-session e HTTPS local com mkcert.

## Como rodar no Windows

Use Node.js 26, npm e mkcert. O projeto foi testado com Node.js 26.13.1. Execute os comandos no PowerShell, a partir da raiz do repositório.

1. Instale as dependências com `npm --prefix backend ci`.
2. Crie um arquivo `.env` na raiz com uma variável `SESSION_SECRET`. Para gerar o valor aleatório, execute `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` e coloque o valor gerado depois de `SESSION_SECRET=`. Guarde o arquivo localmente.
3. Gere os certificados locais:

   ```powershell
   mkcert -install
   New-Item -ItemType Directory -Force .\certs | Out-Null
   mkcert -key-file .\certs\localhost-key.pem -cert-file .\certs\localhost.pem localhost
   ```

4. Inicie o servidor na raiz com `node .\backend\src\server.js`.
5. Abra [https://localhost:3000/](https://localhost:3000/) e crie uma conta para testar o painel.

O servidor abre `database/banco.db`. Se esse arquivo estiver ausente, crie um banco novo na raiz com o esquema e os exemplos:

```powershell
if (!(Test-Path .\database\banco.db)) {
  node -e "const fs=require('node:fs'); const {DatabaseSync}=require('node:sqlite'); const db=new DatabaseSync('database/banco.db'); for(const f of ['schema.sql','seed.sql']) db.exec(fs.readFileSync('database/'+f,'utf8')); db.close();"
}
```

## Rotas principais

| Método e rota | Função | Respostas esperadas |
| --- | --- | --- |
| `POST /api/usuarios` | Cadastrar conta | 201 ou 400 |
| `POST /api/auth/login` | Verificar credenciais e iniciar sessão | 200, 400 ou 401 |
| `GET /api/auth/me` | Consultar a sessão atual | 200 ou 401 |
| `POST /api/auth/logout` | Apagar a sessão e expirar o cookie | 204 |
| `GET /api/empresas` | Listar empresas | 200 |
| `GET /api/empresas/:id` | Consultar uma empresa | 200 ou 404 |
| `POST /api/empresas` | Cadastrar empresa para a conta logada | 201, 400 ou 401 |
| `PUT /api/empresas/:id` | Atualizar empresa da conta logada | 200, 400, 401, 403 ou 404 |
| `DELETE /api/empresas/:id` | Excluir empresa da conta logada | 204, 401, 403 ou 404 |

O código `204` vem sem corpo. As rotas que acessam o banco ou alteram a sessão podem devolver `500` em caso de falha interna.

## Como as partes se comunicam

O Express serve os arquivos da pasta `frontend`. O JavaScript usa `fetch` para chamar a API e atualiza a página pelo DOM. As rotas em `backend/src/server.js` validam os dados e consultam ou gravam no SQLite.

No login, o servidor compara a senha digitada com o hash salvo e guarda o ID do usuário na sessão. O navegador recebe o cookie `connect.sid` com `HttpOnly`, `Secure` e `SameSite=Lax`. O backend usa o ID da sessão para vincular uma empresa à conta logada e liberar alterações somente ao proprietário. A lista de serviços chega como array e é persistida como texto JSON no SQLite.

## Roteiro de demonstração

1. Em HTTPS, crie uma conta e faça login. No DevTools, mostre o `Set-Cookie` com `Secure`.
2. Cadastre uma empresa, abra o perfil público, edite o nome e confirme a mudança.
3. Com outra conta, mostre que uma tentativa de alterar ou excluir a empresa recebe `403`.
4. Volte à conta dona, exclua a empresa e mostre a resposta `204`.
5. Saia e confirme que `GET /api/auth/me` volta a responder `401`.
