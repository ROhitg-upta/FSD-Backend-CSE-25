import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';
import { pathToFileURL } from 'node:url';

const PORT = process.env.PORT || 4000;

// In-memory student records
let nextId = 3;
const students = [
  { id: '1', name: 'Rohit Kumar Gupta', rollNo: '2503201000942', age: 20, course: 'B.Tech CSE' },
  { id: '2', name: 'Priya Verma', rollNo: '2503201000914', age: 21, course: 'B.Tech CSE' }
];

// GraphQL schema definition
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    rollNo: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, rollNo: String!, age: Int!, course: String!): Student!
  }
`);

// Root resolver functions
const rootValue = {
  hello: () => 'Hello from GraphQL API (FSD Workshop-I, Exp 04)!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, rollNo, age, course }) => {
    const newStudent = {
      id: String(nextId++),
      name,
      rollNo,
      age,
      course
    };
    students.push(newStudent);
    return newStudent;
  }
};

export function createApp() {
  const app = express();

  app.get('/', (req, res) => {
    res.json({
      message: 'GraphQL API Server is running',
      endpoint: '/graphql',
      graphiql: `http://localhost:${PORT}/graphql`
    });
  });

  app.use(
    '/graphql',
    graphqlHTTP({
      schema,
      rootValue,
      graphiql: true
    })
  );

  return app;
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
  });
}
