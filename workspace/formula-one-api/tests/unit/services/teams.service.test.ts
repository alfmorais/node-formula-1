import { describe, it, expect, vi, beforeEach } from "vitest";
import { TeamsService, NotFoundError, ConflictError } from "../../../src/services/teams.service";
import { TeamsRepository } from "../../../src/repositories/teams.repository";
import type { Team } from "../../../src/models/team.model";

describe("TeamsService", () => {
  let service: TeamsService;
  let mockRepository: TeamsRepository;

  const mockTeam: Team = {
    id: 1,
    name: "McLaren",
    base: "Woking",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    mockRepository = {
      findAll: vi.fn(),
      findById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      countDrivers: vi.fn(),
    } as unknown as TeamsRepository;

    service = new TeamsService(mockRepository);
  });

  it("should find all teams", async () => {
    vi.mocked(mockRepository.findAll).mockResolvedValue([mockTeam]);
    const teams = await service.findAll();
    expect(teams).toHaveLength(1);
  });

  it("should find team by id", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(mockTeam);
    const team = await service.findById(1);
    expect(team.name).toBe("McLaren");
  });

  it("should throw NotFoundError when team not found", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(null);
    await expect(service.findById(999)).rejects.toThrow(NotFoundError);
  });

  it("should create a team", async () => {
    vi.mocked(mockRepository.create).mockResolvedValue(mockTeam);
    const team = await service.create({ name: "McLaren", base: "Woking" });
    expect(team.name).toBe("McLaren");
  });

  it("should update a team", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(mockTeam);
    vi.mocked(mockRepository.update).mockResolvedValue({ ...mockTeam, name: "McLaren Racing" });
    const team = await service.update(1, { name: "McLaren Racing" });
    expect(team.name).toBe("McLaren Racing");
  });

  it("should throw NotFoundError when updating non-existent team", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(null);
    await expect(service.update(999, { name: "Test" })).rejects.toThrow(NotFoundError);
  });

  it("should delete a team", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(mockTeam);
    vi.mocked(mockRepository.countDrivers).mockResolvedValue(0);
    vi.mocked(mockRepository.delete).mockResolvedValue(mockTeam);
    await expect(service.delete(1)).resolves.not.toThrow();
  });

  it("should throw ConflictError when deleting team with drivers", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(mockTeam);
    vi.mocked(mockRepository.countDrivers).mockResolvedValue(2);
    await expect(service.delete(1)).rejects.toThrow(ConflictError);
  });

  it("should throw NotFoundError when deleting non-existent team", async () => {
    vi.mocked(mockRepository.findById).mockResolvedValue(null);
    await expect(service.delete(999)).rejects.toThrow(NotFoundError);
  });
});
