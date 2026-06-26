import { injectable, inject } from "tsyringe";
import { DriversRepository } from "../repositories/drivers.repository";
import { TeamsRepository } from "../repositories/teams.repository";
import type { CreateDriverInput, UpdateDriverInput } from "../models/driver.model";
import { NotFoundError, ConflictError } from "./teams.service";

@injectable()
export class DriversService {
  constructor(
    @inject(DriversRepository) private driversRepository: DriversRepository,
    @inject(TeamsRepository) private teamsRepository: TeamsRepository
  ) {}

  async findAll(name?: string) {
    return this.driversRepository.findAll(name);
  }

  async findById(id: number) {
    const driver = await this.driversRepository.findById(id);
    if (!driver) {
      throw new NotFoundError("Driver not found");
    }
    return driver;
  }

  async create(data: CreateDriverInput) {
    const team = await this.teamsRepository.findById(data.teamId);
    if (!team) {
      throw new NotFoundError("Team not found");
    }

    const existing = await this.driversRepository.findByCarNumber(data.carNumber);
    if (existing) {
      throw new ConflictError("Car number already in use");
    }

    return this.driversRepository.create(data);
  }

  async update(id: number, data: UpdateDriverInput) {
    await this.findById(id);

    if (data.teamId !== undefined) {
      const team = await this.teamsRepository.findById(data.teamId);
      if (!team) {
        throw new NotFoundError("Team not found");
      }
    }

    if (data.carNumber !== undefined) {
      const existing = await this.driversRepository.findByCarNumber(data.carNumber);
      if (existing && existing.id !== id) {
        throw new ConflictError("Car number already in use");
      }
    }

    return this.driversRepository.update(id, data);
  }

  async delete(id: number) {
    await this.findById(id);
    return this.driversRepository.delete(id);
  }
}
