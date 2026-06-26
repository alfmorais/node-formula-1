import "reflect-metadata";
import fastify from "fastify";
import "./container";
import { registerSwagger } from "./plugins/swagger";
import { registerCors } from "./plugins/cors";
import { registerTeamRoutes } from "./routes/teams.routes";
import { registerDriverRoutes } from "./routes/drivers.routes";

const server = fastify({ logger: true });

async function start() {
  await registerSwagger(server);
  await registerCors(server);
  await registerTeamRoutes(server);
  await registerDriverRoutes(server);

  const port = parseInt(process.env.PORT || "3333");
  await server.listen({ port });
  console.log(`Server running on port ${port}`);
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
