# Experiment 04 — Basic GraphQL API (`express-graphql`)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Set up a basic GraphQL API using **`express-graphql`** with support for queries, mutations, and the interactive GraphiQL UI.

## Folder Structure
```text
Exp-04/
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Setup & Run
```bash
npm install
npm start
```

Open GraphiQL in your browser:
`http://localhost:4000/graphql`

## Sample Queries & Mutations

### 1. Hello Query
```graphql
query {
  hello
}
```

### 2. Get All Students
```graphql
query {
  students {
    id
    name
    rollNo
    age
    course
  }
}
```

### 3. Get Single Student by ID
```graphql
query {
  student(id: "1") {
    name
    rollNo
    course
  }
}
```

### 4. Add a New Student (Mutation)
```graphql
mutation {
  addStudent(name: "Aarav Sharma", rollNo: "2503201000901", age: 19, course: "B.Tech CSE") {
    id
    name
    rollNo
  }
}
```

### Test via `curl`
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ hello students { id name age } }"}'
```
