const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

// Define GraphQL Schema
const schema = buildSchema(`
  type Query {
    hello: String
    student(id: Int!): String
  }
`);

// Define Resolvers
const root = {
    hello: () => 'Hello from GraphQL API!',
    student: ({ id }) => `Fetching details for Student ID: ${id}`
};

const app = express();
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true, // Enables interactive UI
}));

app.listen(4000, () => {
    console.log('GraphQL Server running at http://localhost:4000/graphql');
});
