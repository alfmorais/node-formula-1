import type { FastifyInstance } from "fastify";
import { container } from "tsyringe";
import { DriversController } from "../controllers/drivers.controller";
import {
  createDriverJsonSchema,
  updateDriverJsonSchema,
  driverResponseJsonSchema,
} from "../schemas/drivers.schema";

const errorSchema = {
  type: "object",
  properties: {
    message: { type: "string" },
  },
};

const listResponseSchema = {
  type: "object",
  properties: {
    drivers: {
      type: "array",
      items: driverResponseJsonSchema,
    },
  },
};

const singleResponseSchema = {
  type: "object",
  properties: {
    driver: driverResponseJsonSchema,
  },
};

export async function registerDriverRoutes(server: FastifyInstance) {
  const controller = container.resolve(DriversController);

  server.get(
    "/drivers",
    {
      schema: {
        querystring: {
          type: "object",
          properties: {
            name: { type: "string", description: "Filter by driver name" },
          },
        },
        response: { 200: listResponseSchema },
        tags: ["Drivers"],
      },
    },
    controller.findAll.bind(controller)
  );

  server.get(
    "/drivers/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "string" } } },
        response: { 200: singleResponseSchema, 404: errorSchema },
        tags: ["Drivers"],
      },
    },
    controller.findById.bind(controller)
  );

  server.post(
    "/drivers",
    {
      schema: {
        body: createDriverJsonSchema,
        response: { 201: driverResponseJsonSchema, 400: errorSchema },
        tags: ["Drivers"],
      },
    },
    controller.create.bind(controller)
  );

  server.put(
    "/drivers/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "string" } } },
        body: updateDriverJsonSchema,
        response: { 200: driverResponseJsonSchema, 404: errorSchema, 400: errorSchema },
        tags: ["Drivers"],
      },
    },
    controller.update.bind(controller)
  );

  server.delete(
    "/drivers/:id",
    {
      schema: {
        params: { type: "object", properties: { id: { type: "string" } } },
        response: { 204: { type: "null" }, 404: errorSchema },
        tags: ["Drivers"],
      },
    },
    controller.delete.bind(controller)
  );
}
