import { gql } from 'apollo-server';

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    category: String!
    price: Float
    description: String
  }

  type Query {
    getProductById(id: ID!): Product
    getProductsByName(name: String!): [Product]
    getProductsByCategory(category: String!): [Product]
    getAllProducts: [Product]
  }

  type Mutation {
    addProduct(
      name: String!
      category: String!
      price: Float
      description: String
    ): Product
    updateProduct(
      id: ID!
      name: String
      category: String
      price: Float
      description: String
    ): Product
    deleteProduct(id: ID!): Boolean
  }
`;

export default typeDefs;
