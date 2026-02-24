import { z } from "zod";
import { insertDownloadSchema, downloads, downloadRequestSchema, downloadResponseSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  downloads: {
    recent: {
      method: 'GET' as const,
      path: '/api/downloads/recent' as const,
      responses: {
        200: z.array(z.custom<typeof downloads.$inferSelect>()),
      },
    },
    process: {
      method: 'POST' as const,
      path: '/api/downloads/process' as const,
      input: downloadRequestSchema,
      responses: {
        200: downloadResponseSchema,
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}