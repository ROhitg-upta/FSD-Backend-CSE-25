# Experiment 05 — `GET`, `POST`, `PUT`, `DELETE` Routes in Node.js

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Create routes that handle **`GET`**, **`POST`**, **`PUT`**, and **`DELETE`** in pure Node.js using the built-in `http` module (no external frameworks).

## Folder Structure
```text
Exp-05/
├── package.json
├── README.md
└── server.js
```

## Routes
| Method | Endpoint | Action | Status |
| --- | --- | --- | --- |
| `GET` | `/` | Server status & route list | `200 OK` |
| `GET` | `/items` | Get all items | `200 OK` |
| `GET` | `/items/:id` | Get one item by ID | `200` / `404` |
| `POST` | `/items` | Create a new item | `201` / `400` |
| `PUT` | `/items/:id` | Update an item by ID | `200` / `400` / `404` |
| `DELETE` | `/items/:id` | Delete an item by ID | `200` / `404` |

## Run & Test
```bash
npm start
```

```bash
# GET all items
curl http://localhost:3000/items

# POST create item
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"title":"Practice Node Routing","status":"pending"}'

# PUT update item
curl -X PUT http://localhost:3000/items/3 \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# DELETE item
curl -X DELETE http://localhost:3000/items/3
```
