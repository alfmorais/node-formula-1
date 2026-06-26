import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import type { FastifyInstance } from "fastify";

export async function registerSwagger(server: FastifyInstance) {
  await server.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Formula One API",
        description: "API de gerenciamento de times e pilotos de Fórmula 1",
        version: "1.0.0",
      },
      servers: [{ url: "http://localhost:3333" }],
      tags: [
        { name: "Teams", description: "Gerenciamento de times" },
        { name: "Drivers", description: "Gerenciamento de pilotos" },
      ],
    },
  });

  await server.register(fastifySwaggerUi, {
    routePrefix: "/docs",
  });
}
