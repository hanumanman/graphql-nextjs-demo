// Next.js Custom Route Handler: https://nextjs.org/docs/app/building-your-application/routing/router-handlers
import { createSchema, createYoga } from 'graphql-yoga'

interface NextContext {
  params: Promise<Record<string, string>>
}

const { handleRequest } = createYoga<NextContext>({
  schema: createSchema({
    typeDefs: /* GraphQL */ `
      type Query {
        greetings: String
        users: [User!]!
        user(id: ID!): User
      }

      type Mutation {
        createUser(name: String!, email: String!): User!
        updateUser(id: ID!, name: String, email: String): User
        deleteUser(id: ID!): Boolean!
      }

      type User {
        id: ID!
        name: String!
        email: String!
        createdAt: String!
      }
    `,
    resolvers: {
      Query: {
        greetings: () => 'This is the `greetings` field of the root `Query` type',
        users: () => [
          { id: '1', name: 'Alice', email: 'alice@example.com', createdAt: new Date().toISOString() },
          { id: '2', name: 'Bob', email: 'bob@example.com', createdAt: new Date().toISOString() },
          { id: '3', name: 'Charlie', email: 'charlie@example.com', createdAt: new Date().toISOString() }
        ],
        user: (_, { id }) => {
          const users = [
            { id: '1', name: 'Alice', email: 'alice@example.com', createdAt: new Date().toISOString() },
            { id: '2', name: 'Bob', email: 'bob@example.com', createdAt: new Date().toISOString() },
            { id: '3', name: 'Charlie', email: 'charlie@example.com', createdAt: new Date().toISOString() }
          ]
          return users.find(user => user.id === id)
        }
      },
      Mutation: {
        createUser: (_, { name, email }) => ({
          id: Math.random().toString(36).substring(2, 11),
          name,
          email,
          createdAt: new Date().toISOString()
        }),
        updateUser: (_, { id, name, email }) => {
          // In a real app, you'd update the database
          return {
            id,
            name: name || 'Updated Name',
            email: email || 'updated@example.com',
            createdAt: new Date().toISOString()
          }
        },
        deleteUser: (_, { id: _id }) => {
          // In a real app, you'd delete from the database
          return true
        }
      }
    }
  }),

  // While using Next.js file convention for routing, we need to configure Yoga to use the correct endpoint
  graphqlEndpoint: '/api/graphql',

  // Yoga needs to know how to create a valid Next response
  fetchAPI: { Response }
})

export { handleRequest as GET, handleRequest as POST, handleRequest as OPTIONS }