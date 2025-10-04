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
    getAllProducts: [Product]
  }

  type Mutation {
    addProduct(
      name: String!
      category: String!
      price: Float
      description: String
    ): Product
  }
`;
export default typeDefs;
