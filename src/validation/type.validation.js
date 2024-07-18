import { z } from "zod";

export const typeSchema = z.object({
  type: z
    .string({
      required_error: "Type Name is required",
      message: "Type Name is required",
    })
    .min(2, "At least 2 char you have to write"),
});
