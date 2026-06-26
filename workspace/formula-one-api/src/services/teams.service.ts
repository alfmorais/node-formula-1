import { injectable, inject } from "tsyringe";
import { TeamsRepository } from "../repositories/teams.repository";
import type { CreateTeamInput, UpdateTeamInput } from "../models/team.model";

@injectable()
export class TeamsService {
  constructor(
    @inject(TeamsRepository) private teamsRepository: TeamsRepository
  ) {}

  async findAll() {
    return this.teamsRepository.findAll();
  }

  async findById(id: number) {
    const team = await this.teamsRepository.findById(id);
    if (!team) {
      throw new NotFoundError("Team not found");
    }
    return team;
  }

  async create(data: CreateTeamInput) {
    return this.teamsRepository.create(data);
  }

  async update(id: number, data: UpdateTeamInput) {
    await this.findById(id);
    return this.teamsRepository.update(id, data);
  }

  async delete(id: number) {
    await this.findById(id);
    const driverCount = await this.teamsRepository.countDrivers(id);
    if (driverCount > 0) {
      throw new ConflictError("Cannot delete team with existing drivers");
    }
    return this.teamsRepository.delete(id);
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConflictError";
  }
}
