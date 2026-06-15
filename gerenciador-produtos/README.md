# Gerenciador de Produtos

## Descrição

Este projeto é um sistema simples de gerenciamento de produtos com frontend em React e backend em Node.js/Express. Ele permite cadastrar, listar, filtrar e excluir produtos, utilizando uma API REST e armazenamento em JSON no backend.

## Tecnologias

- Frontend
  - React
  - React Router DOM
  - Axios
  - Vite
- Backend
  - Node.js
  - Express
  - CORS
  - fs/promises
- Estado e arquitetura
  - React Context API
  - Estrutura modular com controllers, services, routes e utils

## Estrutura do projeto

```
gerenciador-produtos/
├── frontend/
│   ├── package.json
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── contexts/
│   │   │   └── ProductsContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── ProductList.jsx
│   │   │   └── ProductRegister.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── productService.js
│   │   └── styles/
│   │       ├── Home.css
│   │       ├── Layout.css
│   │       ├── Navbar.css
│   │       ├── form.css
│   │       ├── global.css
│   │       ├── list.css
│   │       └── responsive.css
│   └── ...
└── backend/
    ├── package.json
    └── src/
        ├── server.js
        ├── controllers/
        │   └── productController.js
        ├── routes/
        │   └── productRoutes.js
        ├── services/
        │   └── productService.js
        ├── utils/
        │   ├── fileHandler.js
        │   └── products.json
        └── data/
            └── products.json
```

## Instalação

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Execução

### Iniciar backend

```bash
cd backend
npm start
```

O backend ficará disponível em `http://localhost:3001`.

### Iniciar frontend

```bash
cd frontend
npm run dev
```

O frontend roda na porta configurada pelo Vite, geralmente `http://localhost:5173`.

## Endpoints

### Backend

- `GET /api/products` - Lista todos os produtos
- `GET /api/products/:id` - Recupera produto por ID
- `POST /api/products` - Cria novo produto
- `DELETE /api/products/:id` - Deleta produto por ID

### Exemplo de payload para criação

```json
{
  "name": "Notebook",
  "category": "Eletrônicos",
  "price": 3200,
  "quantity": 10,
  "description": "Notebook para uso profissional"
}
```

## Context API

O frontend utiliza `ProductsContext` para compartilhar o estado de produtos entre páginas e componentes. O contexto expõe:

- `products` - lista atual de produtos
- `loading` - estado de carregamento
- `error` - mensagem de erro
- `fetchProducts()` - busca produtos da API
- `createProduct(productData)` - cria produto na API e atualiza o estado
- `deleteProduct(id)` - exclui produto na API e atualiza o estado

## Validações

O projeto possui validações tanto no frontend quanto no backend:

### Frontend

- `name` é obrigatório e tem mínimo de 3 caracteres
- `category` é obrigatório
- `price` é obrigatório e deve ser maior que 0
- `quantity` é obrigatório e deve ser maior ou igual a 0
- `description` é obrigatório e tem mínimo de 10 caracteres

### Backend

- ID válido em requisições que usam `:id`
- Armazenamento em JSON com leitura/escrita segura

## Kanban

- [x] Criar backend Express
- [x] Criar rotas de produtos
- [x] Implementar fileHandler para leitura e escrita
- [x] Criar serviço de produtos no backend
- [x] Criar controller com validações e respostas HTTP
- [x] Implementar frontend com React Router
- [x] Criar contexto compartilhado de produtos
- [x] Implementar cadastro de produto com validação
- [x] Implementar listagem com filtro e exclusão
- [ ] Ajustar estilos finais e responsividade

## Sugestões de commits

- `feat: inicializar backend com Express e CORS`
- `feat: adicionar fileHandler para persistência JSON`
- `feat: criar service e controller de produtos`
- `feat: configurar routes /api/products`
- `feat: iniciar frontend React com React Router`
- `feat: criar ProductsContext para estado global`
- `feat: implementar cadastro de produto com validação`
- `feat: implementar listagem e filtro de produtos`
- `style: adicionar estilos globais e responsivos`
- `fix: ajustar integração entre frontend e backend`
