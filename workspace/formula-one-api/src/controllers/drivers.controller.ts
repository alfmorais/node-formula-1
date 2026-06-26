import type { FastifyReply, FastifyRequest } from "fastify";
import { injectable, inject } from "tsyringe";
import { DriversService } from "../services/drivers.service";
import { NotFoundError, ConflictError } from "../services/teams.service";
import { createDriverSchema, updateDriverSchema } from "../schemas/drivers.schema";

@injectable()
export class DriversController {
  constructor(
    @inject(DriversService) private driversService: DriversService
  ) {}

  async findAll(
    request: FastifyRequest<{ Querystring: { name?: string } }>,
    reply: FastifyReply
  ) {
    const drivers = await this.driversService.findAll(request.query.name);
    return reply.status(200).send({ drivers });
  }

  async findById(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    try {
      const id = parseInt(request.params.id);
      const driver = await this.driversService.findById(id);
      return reply.status(200).send({ driver });
    } catch (error) {
      if (error instanceof NotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      throw error;
    }
  }

  async create(
    request: FastifyRequest<{ Body: unknown }>,
    reply: FastifyReply
  ) {
    const result = createDriverSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        message: "Validation error",
        errors: result.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      });
    }

    try {
      const driver = await this.driversService.create(result.data);
      return reply.status(201).send(driver);
    } catch (error) {
      if (error instanceof NotFoundError) {
        return reply.status(400).send({ message: error.message });
      }
      if (error instanceof ConflictError) {
        return reply.status(400).send({ message: error.message });
      }
      throw error;
    }
  }

  async update(
    request: FastifyRequest<{ Params: { id: string }; Body: unknown }>,
    reply: FastifyReply
  ) {
    const result = updateDriverSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        message: "Validation error",
        errors: result.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      });
    }

    try {
      const id = parseInt(request.params.id);
      const driver = await this.driversService.update(id, result.data);
      return reply.status(200).send(driver);
    } catch (error) {
      if (error instanceof NotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      if (error instanceof ConflictError) {
        return reply.status(400).send({ message: error.message });
      }
      throw error;
    }
  }

  async delete(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    try {
      const id = parseInt(request.params.id);
      await this.driversService.delete(id);
      return reply.status(204).send();
    } catch (error) {
      if (error instanceof NotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      throw error;
    }
  }
}
