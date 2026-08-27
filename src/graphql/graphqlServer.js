import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

import jwt from "jsonwebtoken";

export async function configurarGraphQL(app) {

    const server = new ApolloServer({
        typeDefs,
        resolvers
    });

    await server.start();

    app.use(
        "/graphql",
        expressMiddleware(server, {
            context: async ({ req }) => {

                const authorization =
                    req.headers.authorization;

                if (!authorization) {
                    return {
                        usuario: null
                    };
                }

                try {

                    const token =
                        authorization.split(" ")[1];

                    const usuario = jwt.verify(
                        token,
                        process.env.JWT_SECRET
                    );

                    return {
                        usuario
                    };

                } catch (erro) {

                    return {
                        usuario: null
                    };

                }
            }
        })
    );

    console.log("GraphQL disponível em /graphql");
}