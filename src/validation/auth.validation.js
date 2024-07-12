import { z } from "zod";

export const loginSchema = z.object({
  email: z.string({message:"Email is required"}).email({ message: "Please enter a valid email address" }),
  password: z.string({message:"Password is required"}).min(6, { message: "Password must be at least 6 characters long" }),
});

export const signupSchema = z
  .object({
    firstName: z.string({message:"First name is required"}).min(3, { message: "First name must be at least 3 characters long" }),
    lastName: z.string({message:"Last name is required"}).min(3, { message: "Last name must be at least 3 characters long" }),
    email: z.string({message:"Email is required"}).email({ message: "Please enter a valid email address" }),
    password: z.string({message:"Password is required"}).min(6, { message: "Password must be at least 6 characters long" }),
    confirmPassword: z
      .string({message:"Confirm password is required"})
      .min(6, { message: "Confirm password must be at least 6 characters long" }),
    address: z.string({message:"Address is required"}).min(1, { message: "Address is required" }),
    phoneNo: z.string({message:"Phone number is required"}).min(10, { message: "Phone number is required" }),
    avatar: z
      .instanceof(FileList)
      .refine((file) => {
        console.log(file);
        return !file 
      }, "File is required")
      .refine((file) => {
        console.log(file);
        return  file[0]?.size <= 1024 * 1024 * 3;
      }, "File size must be less than 3MB")
      .refine((file) => {
        return ["image/png", "image/jpg", "image/jpeg"].includes(file[0]?.type);
      }, "File must be a PNG, JPG or JPEG"),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    "Passwords do not match"
  );