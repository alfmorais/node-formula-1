import { z } from "zod/v4";
import { toJsonSchema } from "./utils";

export const createTeamSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  base: z.string().min(1, "Base is required").max(200),
});

export const updateTeamSchema = z.object({
  name: z.string().min(1, "Name is required").max(100).optional(),
  base: z.string().min(1, "Base is required").max(200).optional(),
});

export const teamResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  base: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;

export const createTeamJsonSchema = toJsonSchema(createTeamSchema);
export const updateTeamJsonSchema = toJsonSchema(updateTeamSchema);
export const teamResponseJsonSchema = toJsonSchema(teamResponseSchema);
