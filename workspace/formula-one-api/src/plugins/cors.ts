import fastifyCors from "@fastify/cors";
import type { FastifyInstance } from "fastify";

export async function registerCors(server: FastifyInstance) {
  await server.register(fastifyCors, {
    origin: "*",
  });
}
