# Projeto Books

## Descrição
Este é um projeto de API RESTful para gerenciamento de livros e clientes, construído com Fastify e TypeScript. Ele oferece funcionalidades para criar, ler, atualizar e deletar (CRUD) informações de livros e clientes, utilizando um banco de dados SQLite.

## Funcionalidades
- Gerenciamento completo de livros (CRUD).
- Gerenciamento completo de clientes (CRUD).
- API RESTful bem definida.
- Validação de dados com Zod.

## Tecnologias Utilizadas
- **Fastify:** Framework web rápido e de baixo overhead para Node.js.
- **TypeScript:** Linguagem de programação que adiciona tipagem estática ao JavaScript.
- **Better SQLite3:** Driver SQLite síncrono e rápido para Node.js.
- **Zod:** Biblioteca de declaração e validação de esquemas.
- **Consola:** Console elegante para Node.js.
- **Chalk:** Estilização de terminal.
- **http-status-codes:** Constantes de códigos de status HTTP.
- **quick.db:** Banco de dados simples baseado em arquivos.
- **tsx:** Transpiler e executor de TypeScript para Node.js.

## Instalação

Para configurar e rodar o projeto localmente, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd books
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Crie o arquivo de variáveis de ambiente:**
    Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:
    ```
    # Exemplo de variáveis de ambiente
    PORT=3000
    DATABASE_PATH=./localdb.sqlite
    ```

4.  **Compile o projeto:**
    ```bash
    npm run build
    ```

## Uso

### Iniciar o Servidor em Modo de Desenvolvimento
```bash
npm run dev
```
O servidor estará disponível em `http://localhost:3000` (ou na porta configurada no seu `.env`).

### Iniciar o Servidor em Produção
```bash
npm start
```

### Endpoints da API

**Livros:**
- `GET /books`: Lista todos os livros.
- `GET /books/:id`: Retorna um livro específico.
- `POST /books`: Cria um novo livro.
- `PUT /books/:id`: Atualiza um livro existente.
- `DELETE /books/:id`: Deleta um livro.

**Clientes:**
- `GET /clients`: Lista todos os clientes.
- `GET /clients/:id`: Retorna um cliente específico.
- `POST /clients`: Cria um novo cliente.
- `PUT /clients/:id`: Atualiza um cliente existente.
- `DELETE /clients/:id`: Deleta um cliente.

## Estrutura do Projeto

```
.
├───src/
│   ├───index.ts              # Ponto de entrada da aplicação
│   ├───controllers/          # Lógica de manipulação de requisições
│   │   ├───books/
│   │   └───clients/
│   ├───database/             # Configuração do banco de dados e schemas
│   │   ├───index.ts
│   │   └───schemas/
│   │       ├───book.ts
│   │       └───client.ts
│   ├───middlewares/          # Middlewares da aplicação
│   ├───routes/               # Definição das rotas da API
│   │   ├───home.ts
│   │   ├───books/
│   │   └───clients/
│   ├───services/             # Lógica de negócio e interação com o banco de dados
│   │   ├───books.ts
│   │   └───clients.ts
│   ├───settings/             # Configurações de ambiente e tipos globais
│   ├───types/                # Definições de tipos personalizados
│   └───utils/                # Funções utilitárias
├───build/                    # Saída da compilação TypeScript
├───.env                      # Variáveis de ambiente
├───localdb.sqlite            # Banco de dados SQLite
├───package.json              # Metadados e dependências do projeto
├───tsconfig.json             # Configurações do TypeScript
└───README.md                 # Este arquivo
```

## Contribuição
Contribuições são bem-vindas! Siga os passos abaixo para contribuir:

1.  Faça um fork do repositório.
2.  Crie uma nova branch (`git checkout -b feature/sua-feature`).
3.  Faça suas alterações e commit (`git commit -m 'feat: Adiciona nova feature'`).
4.  Envie para a branch (`git push origin feature/sua-feature`).
5.  Abra um Pull Request.

## Licença
Este projeto está licenciado sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
