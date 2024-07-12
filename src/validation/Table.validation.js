import { z } from "zod";

// Function to create a new table schema with optional is_available field
export function createTableSchema(isEditing) {
  return z.object({
    tableNo: z
      .string({
        required_error: "Table number is required",
        message: "Table number is required",
      })
      .min(1, "Table number is required"),
    capacity: z
      .string({
        required_error: "Capacity is required",
        message: "Capacity is required",
      })
      .min(1, "Capacity must be at least 1")
      .max(100, "Capacity must be at most 100"),
    is_available: isEditing
      ? z.string({
          required_error: "Status is required",
          message: "Status is required",
        })
      : z.string().optional(),
  });
}
