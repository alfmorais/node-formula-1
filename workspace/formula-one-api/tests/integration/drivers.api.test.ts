import { describe, it, expect, beforeAll, afterAll } from "vitest";
import fastify from "fastify";
import { PrismaClient } from "@prisma/client";
import { registerTeamRoutes } from "../../src/routes/teams.routes";
import { registerDriverRoutes } from "../../src/routes/drivers.routes";
import { registerSwagger } from "../../src/plugins/swagger";
import { registerCors } from "../../src/plugins/cors";
import "../../src/container";

const prisma = new PrismaClient();

describe("Drivers API", () => {
  const server = fastify();
  let teamId: number;

  beforeAll(async () => {
    await prisma.driver.deleteMany();
    await prisma.team.deleteMany();
    await registerSwagger(server);
    await registerCors(server);
    await registerTeamRoutes(server);
    await registerDriverRoutes(server);
    await server.ready();

    const team = await server.inject({
      method: "POST",
      url: "/teams",
      payload: { name: "Ferrari", base: "Maranello" },
    });
    teamId = team.json().id;
  });

  afterAll(async () => {
    await server.close();
    await prisma.$disconnect();
  });

  it("GET /drivers should return empty list", async () => {
    const response = await server.inject({ method: "GET", url: "/drivers" });
    expect(response.statusCode).toBe(200);
    expect(response.json().drivers).toEqual([]);
  });

  it("POST /drivers should create a driver", async () => {
    const response = await server.inject({
      method: "POST",
      url: "/drivers",
      payload: { name: "Lewis Hamilton", carNumber: 44, teamId },
    });
    expect(response.statusCode).toBe(201);
    expect(response.json().name).toBe("Lewis Hamilton");
  });

  it("POST /drivers should return 400 for duplicate car number", async () => {
    const response = await server.inject({
      method: "POST",
      url: "/drivers",
      payload: { name: "Other Driver", carNumber: 44, teamId },
    });
    expect(response.statusCode).toBe(400);
  });

  it("GET /drivers?name= should filter drivers by name", async () => {
    const response = await server.inject({ method: "GET", url: "/drivers?name=Hamilton" });
    expect(response.statusCode).toBe(200);
    expect(response.json().drivers).toHaveLength(1);
    expect(response.json().drivers[0].name).toBe("Lewis Hamilton");
  });

  it("GET /drivers?name= should return empty when no match", async () => {
    const response = await server.inject({ method: "GET", url: "/drivers?name=Inexistente" });
    expect(response.statusCode).toBe(200);
    expect(response.json().drivers).toEqual([]);
  });

  it("POST /drivers should return 400 for invalid team", async () => {
    const response = await server.inject({
      method: "POST",
      url: "/drivers",
      payload: { name: "Driver", carNumber: 10, teamId: 999 },
    });
    expect(response.statusCode).toBe(400);
  });

  it("GET /drivers/:id should return 404 for non-existent", async () => {
    const response = await server.inject({ method: "GET", url: "/drivers/999" });
    expect(response.statusCode).toBe(404);
    expect(response.json().message).toBe("Driver not found");
  });
});
