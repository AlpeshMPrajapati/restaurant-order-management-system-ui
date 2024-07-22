import { z } from "zod";

// Define the schema for a single order item
const orderItemSchema = z.object({
  item_id: z
    .string({ required_error: "Item is required", message: "Item is required" })
    .min(1, "Item is required"),
  type_id: z
    .string({ required_error: "Type is required", message: "Type is required" })
    .nonempty("Type is required"),
  quantity: z
    .string({
      required_error: "Quantity is required",
      message: "Quantity is required",
    })
    .min(1, "at least one quantity required"),
  price: z.number().optional(),
  id: z.number().optional(),
});

// Define the schema for the entire order form
const orderSchema = z.object({
  status: z.enum(["0", "1", "-1"], "Invalid status"),
  orderItems: z
    .array(orderItemSchema)
    .nonempty("At least one order item is required"),
});

export const createOrderSchema = (permission, roleId) => {
  if (permission && roleId === 2) {
    return orderSchema;
  } else if (!permission && roleId === 2) {
    return z.object({
      status: z.enum(["0", "1", "-1"], "Invalid status"),
    });
  } else if (permission) {
    return z.object({
      orderItems: z
        .array(orderItemSchema)
        .nonempty("At least one order item is required"),
    });
  }
  else {
    return z.string().optional()
  }
};
