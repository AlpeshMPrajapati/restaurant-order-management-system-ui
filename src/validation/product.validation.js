import { z } from "zod";


// Function to create a new product schema with optional productImage field
export function createProductSchema(isEditing) {
  return z.object({
    name: z
      .string({
        required_error: "Product name is required",
        message: "Product name is required",
      })
      .min(3, "Product Name at least 3 character"),
    categoryId: z.string().min(1, "Category is required"),
    price: z
      .string({
        required_error: "Price is required",
        message: "Price is required",
      })
      .min(1, "Please Enter Price"),
    description: z
      .string({
        required_error: "Description is Required",
        message: "Description is Required",
      })
      .min(1, "Description is required"),
    isAvailable: z.string({
      required_error: "isAvailable is Required",
      message: "isAvailable is Required",
    }),
    productImage: isEditing
      ? z
          .instanceof(FileList)
          .refine((file) => {
            return !file || file[0]?.size <= 1024 * 1024 * 3;
          }, "File size must be less than 3MB")
          .refine((file) => {
            return ["image/png", "image/jpg", "image/jpeg"].includes(
              file[0]?.type
            );
          }, "File must be a PNG, JPG or JPEG")
          .optional()
      : z
          .instanceof(FileList)
          .refine((file) => {
            console.log(file);
            return !file;
          }, "File is required")
          .refine((file) => {
            console.log(file);
            return file[0]?.size <= 1024 * 1024 * 3;
          }, "File size must be less than 3MB")
          .refine((file) => {
            return ["image/png", "image/jpg", "image/jpeg"].includes(
              file[0]?.type
            );
          }, "File must be a PNG, JPG or JPEG"),
  });
}
