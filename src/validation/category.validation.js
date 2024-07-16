import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string({
      required_error: "Category Name is required",
      message: "Category Name is required",
    })
    .min(2, "At least 2 char you have to write"),
});
