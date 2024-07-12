import { z } from "zod";

export const orderSchema = z.object({
  status: z.enum(["0", "1", "-1"]),
  order_items: z.array(
    z.object({
      item_id: z.string({
        required_error: "item is required",
        message: "Item is required",
      }),
      type_id: z.string({
        required_error: "type is required",
        message: "Type is required",
      }),
      quantity: z.string({
        required_error: "quantity is required",
        message: "Quantity is required",
      }),
    })
  ),
});
