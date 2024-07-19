import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Please enter a valid email address" }),
  password: z
    .string({ message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" }),
});

export const signupSchema = z
  .object({
    firstName: z
      .string({ message: "First name is required" })
      .min(3, { message: "First name must be at least 3 characters long" }),
    lastName: z
      .string({ message: "Last name is required" })
      .min(3, { message: "Last name must be at least 3 characters long" }),
    email: z
      .string({ message: "Email is required" })
      .email({ message: "Please enter a valid email address" }),
    password: z
      .string({ message: "Password is required" })
      .min(6, { message: "Password must be at least 6 characters long" }),
    confirmPassword: z
      .string({ message: "Confirm password is required" })
      .min(6, {
        message: "Confirm password must be at least 6 characters long",
      }),
    address: z
      .string({ message: "Address is required" })
      .min(1, { message: "Address is required" }),
    phoneNo: z
      .string({ message: "Phone number is required" })
      .min(10, { message: "Phone number is required" }),
    avatar: z
      .instanceof(FileList)
      .refine((file) => {
        return !!file.length;
      }, "File is required")
      .refine((file) => {
        return file[0]?.size <= 1024 * 1024;
      }, "File size must be less than 1MB")
      .refine((file) => {
        return ["image/png", "image/jpg", "image/jpeg"].includes(file[0]?.type);
      }, "File must be a PNG, JPG or JPEG"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string({
      required_error: "Email is required",
      message: "Email is required",
    })
    .email({ required_error: "Invalid Email", message: "Invalid Email" })
    .min(1, "Email is required")
    .max(50, "Email should not exceed 50 characters"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password should be at least 8 characters long")
      .max(16, "Password should not exceed 16 characters"),
    confirmPassword: z
      .string()
      .min(8, "Password should be at least 8 characters long")
      .max(16, "Password should not exceed 16 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
