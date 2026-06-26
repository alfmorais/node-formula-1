import { describe, it, expect, beforeAll, beforeEach } from "vitest";
import { PrismaClient } from "@prisma/client";
import { execSync } from "child_process";
import { TeamsRepository } from "../../../src/repositories/teams.repository";

const testDbUrl = "file:./test-teams.db";
const prisma = new PrismaClient({
  datasources: { db: { url: testDbUrl } },
});

describe("TeamsRepository", () => {
  let repository: TeamsRepository;

  beforeAll(async () => {
    execSync("npx prisma db push --force-reset --accept-data-loss --skip-generate", {
      env: { ...process.env, DATABASE_URL: testDbUrl },
      cwd: process.cwd(),
    });
  });

  beforeEach(async () => {
    await prisma.driver.deleteMany();
    await prisma.team.deleteMany();
    repository = new TeamsRepository(prisma);
  });

  it("should create a team", async () => {
    const team = await repository.create({ name: "McLaren", base: "Woking" });
    expect(team.name).toBe("McLaren");
    expect(team.base).toBe("Woking");
    expect(team.id).toBeDefined();
  });

  it("should find all teams", async () => {
    await repository.create({ name: "Ferrari", base: "Maranello" });
    await repository.create({ name: "Mercedes", base: "Brackley" });
    const teams = await repository.findAll();
    expect(teams).toHaveLength(2);
  });

  it("should find team by id", async () => {
    const created = await repository.create({ name: "Red Bull", base: "Milton Keynes" });
    const found = await repository.findById(created.id);
    expect(found).not.toBeNull();
    expect(found?.name).toBe("Red Bull");
  });

  it("should return null when team not found", async () => {
    const found = await repository.findById(999);
    expect(found).toBeNull();
  });

  it("should update a team", async () => {
    const created = await repository.create({ name: "Williams", base: "Grove" });
    const updated = await repository.update(created.id, { name: "Williams Racing" });
    expect(updated.name).toBe("Williams Racing");
  });

  it("should delete a team", async () => {
    const created = await repository.create({ name: "Haas", base: "Kannapolis" });
    await repository.delete(created.id);
    const found = await repository.findById(created.id);
    expect(found).toBeNull();
  });

  it("should count drivers by team id", async () => {
    const team = await repository.create({ name: "Alpine", base: "Enstone" });
    const count = await repository.countDrivers(team.id);
    expect(count).toBe(0);
  });
});
