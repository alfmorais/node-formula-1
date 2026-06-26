import type { FastifyInstance } from "fastify";
import { container } from "tsyringe";
import { TeamsController } from "../controllers/teams.controller";
import {
  createTeamJsonSchema,
  updateTeamJsonSchema,
  teamResponseJsonSchema,
} from "../schemas/teams.schema";

const errorSchema = {
  type: "object",
  properties: {
    message: { type: "string" },
  },
};

const listResponseSchema = {
  type: "object",
  properties: {
    teams: {
      type: "array",
      items: teamResponseJsonSchema,
    },
  },
};

const singleResponseSchema = {
  type: "object",
  properties: {
    team: teamResponseJsonSchema,
  },
};

export async function registerTeamRoutes(server: FastifyInstance) {
  const controller = container.resolve(TeamsController);

  server.get(
    "/teams",
    {
      schema: {
        response: { 200: listResponseSchema },
        tags: ["Teams"],
      },
    },
    controller.findAll.bind(controller)
  );

  server.get(
    "/teams/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "string" } } },
        response: { 200: singleResponseSchema, 404: errorSchema },
        tags: ["Teams"],
      },
    },
    controller.findById.bind(controller)
  );

  server.post(
    "/teams",
    {
      schema: {
        body: createTeamJsonSchema,
        response: { 201: teamResponseJsonSchema, 400: errorSchema },
        tags: ["Teams"],
      },
    },
    controller.create.bind(controller)
  );

  server.put(
    "/teams/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "string" } } },
        body: updateTeamJsonSchema,
        response: { 200: teamResponseJsonSchema, 404: errorSchema, 400: errorSchema },
        tags: ["Teams"],
      },
    },
    controller.update.bind(controller)
  );

  server.delete(
    "/teams/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "string" } } },
        response: { 204: { type: "null" }, 404: errorSchema, 409: errorSchema },
        tags: ["Teams"],
      },
    },
    controller.delete.bind(controller)
  );
}
