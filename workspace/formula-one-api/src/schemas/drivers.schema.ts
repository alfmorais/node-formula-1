import { z } from "zod/v4";
import { toJsonSchema } from "./utils";

export const createDriverSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  carNumber: z.number().int().positive("Car number must be positive").max(1000),
  teamId: z.number().int().positive("Team ID must be valid"),
});

export const updateDriverSchema = z.object({
  name: z.string().min(1, "Name is required").max(100).optional(),
  carNumber: z.number().int().positive("Car number must be positive").max(1000).optional(),
  teamId: z.number().int().positive("Team ID must be valid").optional(),
});

export const driverResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  carNumber: z.number(),
  teamId: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type CreateDriverInput = z.infer<typeof createDriverSchema>;
export type UpdateDriverInput = z.infer<typeof updateDriverSchema>;

export const createDriverJsonSchema = toJsonSchema(createDriverSchema);
export const updateDriverJsonSchema = toJsonSchema(updateDriverSchema);
export const driverResponseJsonSchema = toJsonSchema(driverResponseSchema);
