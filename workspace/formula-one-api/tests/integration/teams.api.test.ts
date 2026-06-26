import { describe, it, expect, beforeAll, afterAll } from "vitest";
import fastify from "fastify";
import { PrismaClient } from "@prisma/client";
import { registerTeamRoutes } from "../../src/routes/teams.routes";
import { registerSwagger } from "../../src/plugins/swagger";
import { registerCors } from "../../src/plugins/cors";
import "../../src/container";

const prisma = new PrismaClient();

describe("Teams API", () => {
  const server = fastify();

  beforeAll(async () => {
    await prisma.driver.deleteMany();
    await prisma.team.deleteMany();
    await registerSwagger(server);
    await registerCors(server);
    await registerTeamRoutes(server);
    await server.ready();
  });

  afterAll(async () => {
    await server.close();
    await prisma.$disconnect();
  });

  it("GET /teams should return empty list", async () => {
    const response = await server.inject({ method: "GET", url: "/teams" });
    expect(response.statusCode).toBe(200);
    expect(response.json().teams).toEqual([]);
  });

  it("POST /teams should create a team", async () => {
    const response = await server.inject({
      method: "POST",
      url: "/teams",
      payload: { name: "McLaren", base: "Woking" },
    });
    expect(response.statusCode).toBe(201);
    expect(response.json().name).toBe("McLaren");
  });

  it("POST /teams should return 400 for invalid data", async () => {
    const response = await server.inject({
      method: "POST",
      url: "/teams",
      payload: { name: "" },
    });
    expect(response.statusCode).toBe(400);
  });

  it("GET /teams/:id should return 404 for non-existent", async () => {
    const response = await server.inject({ method: "GET", url: "/teams/999" });
    expect(response.statusCode).toBe(404);
    expect(response.json().message).toBe("Team not found");
  });

  it("DELETE /teams/:id should return 404 for non-existent", async () => {
    const response = await server.inject({ method: "DELETE", url: "/teams/999" });
    expect(response.statusCode).toBe(404);
  });
});
