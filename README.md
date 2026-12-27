# Product Store API

REST API for a product store built with **Node.js**, **Express**, **MongoDB**, and **Mongoose**, featuring JWT authentication, dynamic filtering, full-text search, pagination, and interactive OpenAPI (Swagger) documentation.

## Context & Background

This repository consolidates and reproduces in an open portfolio format the back-end architecture I designed and built during my experience as **Back-End Developer and Scrum Master at [Síntese Jr.](https://github.com/Sintese-Jr)** (the junior enterprise of Information Systems at USP) on the **OneSport** web project.

In that project, working across 6 sprints with a 5-person team, I was responsible for:
- **Data modeling** in MongoDB/Mongoose (product catalog with embedded media items, user roles, and schema validations).
- **Authentication and route protection** using hashed passwords (`bcryptjs`) and stateless JWT middleware.
- **Catalog querying for the front-end**, combining pagination, dynamic filters, and text search.
- **API documentation** via Swagger/OpenAPI so front-end teammates could integrate and test endpoints independently.

*(All code and sample data here were written specifically for this public repository, with no proprietary or client data.)*

## Architecture

```mermaid
flowchart LR
    Client["Client / Swagger UI"] --> Express["Express App"]
    Express --> AuthRoutes["/auth routes"]
    Express --> ProdRoutes["/products routes"]
    AuthRoutes --> AuthCtrl["authController"]
    ProdRoutes -->|"GET (public)"| ProdCtrl["produtoController"]
    ProdRoutes -->|"POST / PUT / DELETE"| AuthMW["authMiddleware (JWT)"]
    AuthMW --> ProdCtrl
    AuthCtrl --> Mongoose["Mongoose Models (Usuario, Produto)"]
    ProdCtrl --> Mongoose
    Mongoose --> Mongo[("MongoDB")]
```

## Technical Highlights

- **Parallel Pagination Queries:** `GET /products` executes `Produto.find(...)` and `Produto.countDocuments(...)` concurrently with `Promise.all`, reducing response time while returning pagination metadata (`page`, `limit`, `total`, `totalPages`).
- **Safe Query Limits & ID Validation:** Pagination is capped at 100 items per page, and `ObjectId` parameters are validated with `mongoose.isValidObjectId` to return clean `400 Bad Request` responses instead of unhandled server errors.
- **Dynamic Filters + Full-Text Search:** Combines a MongoDB compound text index (`nome`, `descricao`) with optional query filters (`categoria`, `destaque`, `ativo`).
- **Schema Integrity:** Uses Mongoose schema constraints (`required`, `min`, `enum`, `trim`), embedded subdocuments (`MediaSchema` without redundant `_id`), and `runValidators: true` on updates.
- **Interactive API Docs & Seed Script:** Ready-to-test Swagger UI at `/docs` and an idempotent `npm run seed` script to populate a demo admin user and sample products.

## Tech Stack

- **Runtime & Framework:** Node.js (ESM), Express 5
- **Database & ODM:** MongoDB, Mongoose 8
- **Security & Auth:** JSON Web Token (`jsonwebtoken`), `bcryptjs`, CORS
- **Documentation:** `swagger-jsdoc`, `swagger-ui-express`

## Project Structure

```text
src/
├── app.js                     # Express setup, Swagger config, and server bootstrap
├── seed.js                    # Idempotent seed script (demo admin + sample products)
├── config/
│   └── database.js            # MongoDB connection
├── controller/
│   ├── authController.js      # Login and JWT generation
│   └── produtoController.js   # Product CRUD, filters, search, and pagination
├── middleware/
│   └── authMiddleware.js      # Bearer token verification
├── model/
│   ├── Produto.js             # Product & embedded Media schemas + text index
│   └── Usuario.js             # User schema with email validation and roles
└── routes/
    ├── authRoutes.js          # /auth endpoints + Swagger annotations
    └── produtoRoutes.js       # /products endpoints + Swagger annotations
```

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Health check (`API rodando`) |
| `POST` | `/auth/login` | Public | Authenticates a user and returns a JWT (`7d` expiration) |
| `GET` | `/products` | Public | Lists products with pagination (`page`, `limit`), text `search`, and filters (`categoria`, `destaque`, `ativo`) |
| `GET` | `/products/:id` | Public | Fetches a single product by ID |
| `POST` | `/products` | Bearer JWT | Creates a new product |
| `PUT` | `/products/:id` | Bearer JWT | Updates an existing product with schema validation |
| `DELETE` | `/products/:id` | Bearer JWT | Deletes a product by ID |

### Example Paginated Response (`GET /products?page=1&limit=10&destaque=true`)

```json
{
  "sucesso": true,
  "page": 1,
  "limit": 10,
  "total": 2,
  "totalPages": 1,
  "dados": [
    {
      "_id": "66d01234abcd5678ef901234",
      "nome": "Tênis Running Pro",
      "descricao": "Tênis leve com amortecimento responsivo para treinos e corridas.",
      "preco": 399.9,
      "categoria": "Calçados",
      "media": [
        {
          "tipo": "imagem",
          "link": "https://example.com/images/tenis-running-pro.jpg"
        }
      ],
      "estoque": 25,
      "destaque": true,
      "ativo": true
    }
  ]
}
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas URI

### Setup & Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/PedroCocito/product-store-api.git
   cd product-store-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your values:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/product-store
   JWT_SECRET=your_jwt_secret
   ```

4. **Seed sample data (optional, recommended for quick testing)**
   ```bash
   npm run seed
   ```
   Creates the demo admin account (`admin@email.com` / `senha123`) and 3 sample products if the database is empty.

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Explore the interactive docs**
   Open `http://localhost:3000/docs` in your browser. Authenticate via `POST /auth/login` and paste the returned token into the **Authorize** button in Swagger UI to test protected routes.

## Author

**Pedro Cocito**  
Information Systems student at USP | Back-End Developer  
[GitHub](https://github.com/PedroCocito) · [LinkedIn](https://www.linkedin.com/in/pedro-cocito)
