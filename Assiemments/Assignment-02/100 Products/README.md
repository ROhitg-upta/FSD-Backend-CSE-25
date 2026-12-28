# Assignment 02 — 100 Products REST API (Express.js)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

Express.js REST API preloaded with 100 products (`id`, `name`, `price`, `description`) supporting full CRUD operations, search, price filtering, and pagination.

## Bugs Fixed & Enhancements Added
- Fixed duplicate ID bug on `POST /products` after deletions (`nextId` counter instead of `products.length + 1`)
- Added `GET /products/:id` and `GET /` info route
- Safe partial updates on `PUT /products/:id` (no longer overwrites omitted fields with `undefined`)
- Added input validation, malformed JSON handling, and `400`/`404` responses
- Added query filtering (`?search=`, `?minPrice=`, `?maxPrice=`) and pagination (`?page=&limit=`)

## Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API info & endpoint list |
| `GET` | `/products` | List products (supports `?search=&minPrice=&maxPrice=&page=&limit=`) |
| `GET` | `/products/:id` | Get a single product by ID |
| `POST` | `/products` | Add a new product |
| `PUT` | `/products/:id` | Update a product (full or partial) |
| `DELETE` | `/products/:id` | Delete a product by ID |

## Run
```bash
npm install
npm start
```
Runs at `http://localhost:4000`.
