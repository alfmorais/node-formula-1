import { describe, it, expect, vi, beforeEach } from "vitest";
import { DriversService } from "../../../src/services/drivers.service";
import { DriversRepository } from "../../../src/repositories/drivers.repository";
import { TeamsRepository } from "../../../src/repositories/teams.repository";
import { NotFoundError, ConflictError } from "../../../src/services/teams.service";
import type { Driver } from "../../../src/models/driver.model";
import type { Team } from "../../../src/models/team.model";

describe("DriversService", () => {
  let service: DriversService;
  let mockDriverRepo: DriversRepository;
  let mockTeamRepo: TeamsRepository;

  const mockTeam: Team = {
    id: 1, name: "Ferrari", base: "Maranello",
    createdAt: new Date(), updatedAt: new Date(),
  };

  const mockDriver: Driver = {
    id: 1, name: "Lewis Hamilton", carNumber: 44, teamId: 1,
    createdAt: new Date(), updatedAt: new Date(),
  };

  beforeEach(() => {
    mockDriverRepo = {
      findAll: vi.fn(),
      findById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      findByCarNumber: vi.fn(),
    } as unknown as DriversRepository;

    mockTeamRepo = {
      findById: vi.fn(),
    } as unknown as TeamsRepository;

    service = new DriversService(mockDriverRepo, mockTeamRepo);
  });

  it("should find all drivers", async () => {
    vi.mocked(mockDriverRepo.findAll).mockResolvedValue([mockDriver]);
    const drivers = await service.findAll();
    expect(drivers).toHaveLength(1);
  });

  it("should filter drivers by name", async () => {
    vi.mocked(mockDriverRepo.findAll).mockResolvedValue([mockDriver]);
    const drivers = await service.findAll("Hamilton");
    expect(drivers).toHaveLength(1);
    expect(mockDriverRepo.findAll).toHaveBeenCalledWith("Hamilton");
  });

  it("should find driver by id", async () => {
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(mockDriver);
    const driver = await service.findById(1);
    expect(driver.name).toBe("Lewis Hamilton");
  });

  it("should throw NotFoundError when driver not found", async () => {
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(null);
    await expect(service.findById(999)).rejects.toThrow(NotFoundError);
  });

  it("should create a driver", async () => {
    vi.mocked(mockTeamRepo.findById).mockResolvedValue(mockTeam);
    vi.mocked(mockDriverRepo.findByCarNumber).mockResolvedValue(null);
    vi.mocked(mockDriverRepo.create).mockResolvedValue(mockDriver);

    const driver = await service.create({ name: "Lewis Hamilton", carNumber: 44, teamId: 1 });
    expect(driver.name).toBe("Lewis Hamilton");
  });

  it("should throw NotFoundError when creating driver with invalid team", async () => {
    vi.mocked(mockTeamRepo.findById).mockResolvedValue(null);
    await expect(
      service.create({ name: "Driver", carNumber: 10, teamId: 999 })
    ).rejects.toThrow(NotFoundError);
  });

  it("should throw ConflictError when car number already in use", async () => {
    vi.mocked(mockTeamRepo.findById).mockResolvedValue(mockTeam);
    vi.mocked(mockDriverRepo.findByCarNumber).mockResolvedValue(mockDriver);
    await expect(
      service.create({ name: "Driver", carNumber: 44, teamId: 1 })
    ).rejects.toThrow(ConflictError);
  });

  it("should throw NotFoundError when updating non-existent driver", async () => {
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(null);
    await expect(service.update(999, { name: "Test" })).rejects.toThrow(NotFoundError);
  });

  it("should throw NotFoundError when updating driver with invalid teamId", async () => {
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(mockDriver);
    vi.mocked(mockTeamRepo.findById).mockResolvedValue(null);
    await expect(service.update(1, { teamId: 999 })).rejects.toThrow(NotFoundError);
  });

  it("should throw ConflictError when updating driver with duplicate carNumber", async () => {
    const otherDriver: Driver = { ...mockDriver, id: 2, name: "Other", carNumber: 44 };
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(mockDriver);
    vi.mocked(mockDriverRepo.findByCarNumber).mockResolvedValue(otherDriver);
    await expect(service.update(1, { carNumber: 44 })).rejects.toThrow(ConflictError);
  });

  it("should skip carNumber check when updating without carNumber", async () => {
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(mockDriver);
    vi.mocked(mockDriverRepo.update).mockResolvedValue({ ...mockDriver, name: "Updated" });
    const result = await service.update(1, { name: "Updated" });
    expect(result.name).toBe("Updated");
  });

  it("should delete a driver", async () => {
    vi.mocked(mockDriverRepo.findById).mockResolvedValue(mockDriver);
    vi.mocked(mockDriverRepo.delete).mockResolvedValue(mockDriver);
    await expect(service.delete(1)).resolves.not.toThrow();
  });
});
