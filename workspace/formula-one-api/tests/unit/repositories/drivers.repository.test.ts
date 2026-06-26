import { describe, it, expect, beforeAll, beforeEach } from "vitest";
import { PrismaClient } from "@prisma/client";
import { execSync } from "child_process";
import { DriversRepository } from "../../../src/repositories/drivers.repository";

const testDbUrl = "file:./test-drivers.db";
const prisma = new PrismaClient({
  datasources: { db: { url: testDbUrl } },
});

describe("DriversRepository", () => {
  let repository: DriversRepository;
  let teamId: number;

  beforeAll(async () => {
    execSync("npx prisma db push --force-reset --accept-data-loss --skip-generate", {
      env: { ...process.env, DATABASE_URL: testDbUrl },
      cwd: process.cwd(),
    });
  });

  beforeEach(async () => {
    await prisma.driver.deleteMany();
    await prisma.team.deleteMany();
    const team = await prisma.team.create({ data: { name: "Test Team", base: "Test Base" } });
    teamId = team.id;
    repository = new DriversRepository(prisma);
  });

  it("should create a driver", async () => {
    const driver = await repository.create({ name: "Lewis Hamilton", carNumber: 44, teamId });
    expect(driver.name).toBe("Lewis Hamilton");
    expect(driver.carNumber).toBe(44);
  });

  it("should find all drivers", async () => {
    await repository.create({ name: "Driver A", carNumber: 1, teamId });
    await repository.create({ name: "Driver B", carNumber: 2, teamId });
    const drivers = await repository.findAll();
    expect(drivers).toHaveLength(2);
  });

  it("should find driver by id", async () => {
    const created = await repository.create({ name: "Max Verstappen", carNumber: 1, teamId });
    const found = await repository.findById(created.id);
    expect(found?.name).toBe("Max Verstappen");
  });

  it("should return null when driver not found", async () => {
    const found = await repository.findById(999);
    expect(found).toBeNull();
  });

  it("should update a driver", async () => {
    const created = await repository.create({ name: "Old Name", carNumber: 5, teamId });
    const updated = await repository.update(created.id, { name: "New Name" });
    expect(updated.name).toBe("New Name");
  });

  it("should delete a driver", async () => {
    const created = await repository.create({ name: "To Delete", carNumber: 99, teamId });
    await repository.delete(created.id);
    const found = await repository.findById(created.id);
    expect(found).toBeNull();
  });

  it("should find by car number", async () => {
    await repository.create({ name: "Charles Leclerc", carNumber: 16, teamId });
    const found = await repository.findByCarNumber(16);
    expect(found).not.toBeNull();
    expect(found?.name).toBe("Charles Leclerc");
  });
});
