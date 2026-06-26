import type { FastifyReply, FastifyRequest } from "fastify";
import { injectable, inject } from "tsyringe";
import { TeamsService, NotFoundError, ConflictError } from "../services/teams.service";
import { createTeamSchema, updateTeamSchema } from "../schemas/teams.schema";

@injectable()
export class TeamsController {
  constructor(
    @inject(TeamsService) private teamsService: TeamsService
  ) {}

  async findAll(_request: FastifyRequest, reply: FastifyReply) {
    const teams = await this.teamsService.findAll();
    return reply.status(200).send({ teams });
  }

  async findById(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    try {
      const id = parseInt(request.params.id);
      const team = await this.teamsService.findById(id);
      return reply.status(200).send({ team });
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
    const result = createTeamSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        message: "Validation error",
        errors: result.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      });
    }

    const team = await this.teamsService.create(result.data);
    return reply.status(201).send(team);
  }

  async update(
    request: FastifyRequest<{ Params: { id: string }; Body: unknown }>,
    reply: FastifyReply
  ) {
    const result = updateTeamSchema.safeParse(request.body);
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
      const team = await this.teamsService.update(id, result.data);
      return reply.status(200).send(team);
    } catch (error) {
      if (error instanceof NotFoundError) {
        return reply.status(404).send({ message: error.message });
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
      await this.teamsService.delete(id);
      return reply.status(204).send();
    } catch (error) {
      if (error instanceof NotFoundError) {
        return reply.status(404).send({ message: error.message });
      }
      if (error instanceof ConflictError) {
        return reply.status(409).send({ message: error.message });
      }
      throw error;
    }
  }
}
