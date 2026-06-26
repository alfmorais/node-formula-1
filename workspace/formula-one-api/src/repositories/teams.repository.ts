import { PrismaClient } from "@prisma/client";
import { injectable, inject } from "tsyringe";
import type { CreateTeamInput, UpdateTeamInput } from "../models/team.model";

@injectable()
export class TeamsRepository {
  constructor(@inject(PrismaClient) private prisma: PrismaClient) {}

  async findAll() {
    return this.prisma.team.findMany({ orderBy: { id: "asc" } });
  }

  async findById(id: number) {
    return this.prisma.team.findUnique({ where: { id } });
  }

  async create(data: CreateTeamInput) {
    return this.prisma.team.create({ data });
  }

  async update(id: number, data: UpdateTeamInput) {
    return this.prisma.team.update({ where: { id }, data });
  }

  async delete(id: number) {
    return this.prisma.team.delete({ where: { id } });
  }

  async countDrivers(id: number) {
    return this.prisma.driver.count({ where: { teamId: id } });
  }
}
