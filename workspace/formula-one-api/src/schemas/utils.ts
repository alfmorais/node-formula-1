import { z } from "zod/v4";

export function toJsonSchema(schema: z.ZodType): Record<string, unknown> {
  const jsonSchema = z.toJSONSchema(schema) as Record<string, unknown>;
  if (jsonSchema && typeof jsonSchema === "object") {
    delete (jsonSchema as Record<string, unknown>)["$schema"];
  }
  return jsonSchema;
}
