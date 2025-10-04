import { ApolloServer } from 'apollo-server';
import typeDefs from './schema.js';

const products = [];

const resolvers = {
  Query: {
    getAllProducts: () => products,
  },
  Mutation: {
    addProduct: (_, { name, category, price, description }) => {
      const newProduct = {
        id: String(products.length + 1),
        name,
        category,
        price,
        description,
      };
      products.push(newProduct);
      return newProduct;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
