import { PrismaClient } from "@prisma/client";
import { injectable, inject } from "tsyringe";
import type { CreateDriverInput, UpdateDriverInput } from "../models/driver.model";

@injectable()
export class DriversRepository {
  constructor(@inject(PrismaClient) private prisma: PrismaClient) {}

  async findAll(name?: string) {
    const where = name
      ? { name: { contains: name } }
      : {};
    return this.prisma.driver.findMany({ where, orderBy: { id: "asc" } });
  }

  async findById(id: number) {
    return this.prisma.driver.findUnique({ where: { id } });
  }

  async create(data: CreateDriverInput) {
    return this.prisma.driver.create({ data });
  }

  async update(id: number, data: UpdateDriverInput) {
    return this.prisma.driver.update({ where: { id }, data });
  }

  async delete(id: number) {
    return this.prisma.driver.delete({ where: { id } });
  }

  async findByCarNumber(carNumber: number) {
    return this.prisma.driver.findUnique({ where: { carNumber } });
  }
}
