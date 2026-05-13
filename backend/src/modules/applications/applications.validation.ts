import { z } from "zod";

export const applicationsQuerySchema = z.object({
  body: z.object({}).default({}),
  params: z.object({}).default({}),
  query: z.object({
    status: z
      .enum(["pending", "reviewing", "shortlisted", "interview", "accepted", "rejected"])
      .optional(),
    search: z.string().trim().optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});
