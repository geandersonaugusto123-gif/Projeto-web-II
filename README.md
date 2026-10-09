# Geanderson Full Stack

Projeto da avaliação N1 de Desenvolvimento Web II. O front-end React consome a API REST Spring Boot; a API persiste os dados no H2.

Repositório: https://github.com/geandersonaugusto123-gif/Projeto-web-II

## Requisitos

- Java 21
- Node.js 20.19+ ou 22.12+
- npm

## Executar

Em um terminal, na raiz do projeto, inicie a API:

```powershell
.\mvnw.cmd spring-boot:run
```

Em outro terminal, instale as dependências e inicie o React:

```powershell
cd src/main/frontend
npm.cmd install
npm.cmd run dev
```

No Windows PowerShell, use `npm.cmd` para evitar o bloqueio de scripts do atalho `npm.ps1`.

Abra o endereço local exibido pelo Vite (normalmente `http://localhost:5173`). O back-end fica em `http://localhost:8080`.

## Cadastros e API

Cada cadastro oferece listagem, consulta por ID, criação, edição e exclusão:

- Usuários: `/api/usuarios`
- Permissões: `/api/permissoes`
- Produtos: `/api/produtos`

Os endpoints usam `GET`, `POST`, `PUT /{id}` e `DELETE /{id}`. As regras de validação e unicidade ficam na camada Service. A senha do usuário é recebida apenas pelo cadastro/edição, guardada como hash BCrypt e omitida das respostas.

## Banco H2

O H2 está configurado como banco em arquivo (`database-n1.mv.db`, na raiz do projeto), para manter os dados entre reinicializações sem reaproveitar um arquivo de banco preexistente. O arquivo é ignorado pelo Git. Console: `http://localhost:8080/h2-console`, JDBC URL `jdbc:h2:file:./database-n1`, usuário `sa`, senha vazia.

O driver PostgreSQL também está declarado no Maven para manter o ambiente preparado para uma configuração posterior. A aplicação inicia no H2.

## Organização

- `src/main/java/.../controller`: endpoints HTTP
- `src/main/java/.../service`: regras de negócio
- `src/main/java/.../repository`: persistência Spring Data JPA
- `src/main/java/.../model`: entidades e entrada de usuário
- `src/main/frontend/src/components`: formulários e itens de lista
- `src/main/frontend/src/pages`: telas dos três cadastros
- `src/main/frontend/src/services/api.ts`: cliente Axios
- `src/main/frontend/src/types`: contratos TypeScript

O projeto mantém HTML sem folha de estilos dedicada, conforme o escopo visual entendido para esta avaliação. A dependência Spring Security está presente; nesta etapa, os endpoints são liberados para permitir o CRUD sem autenticação, e o hash da senha não representa um fluxo de login.
