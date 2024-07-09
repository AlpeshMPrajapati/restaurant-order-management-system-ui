// Signup.js
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../../components/common/Input/Input";
import TextArea from "../../components/common/TextArea/TextArea";
import Button from "../../components/common/Button/Button";
import { IoIosRemoveCircleOutline } from "react-icons/io";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { clearError, signup } from "../../redux/slices/AuthSlice";
import { handleKeyPress } from "../../validation/number.validation";
import toast from "react-hot-toast";
// zod schema for the signup page
const signupSchema = z
  .object({
    firstName: z.string().min(3),
    lastName: z.string().min(3),
    email: z.string().email({ message: "Email is required" }),
    password: z.string().min(6, { message: "Password is required" }),
    confirmPassword: z
      .string()
      .min(6, { message: "Confirm Password is required" }),
    address: z.string().min(1, { message: "Address is required" }),
    phoneNo: z.string().min(10, { message: "Phone number is required" }),
    avatar: z
      .instanceof(FileList)
      .refine((file) => {
        console.log(file);
        return !file || file[0]?.size <= 1024 * 1024 * 3;
      }, "File size must be less than 3MB")
      .refine((file) => {
        return ["image/png", "image/jpg", "image/jpeg"].includes(file[0]?.type);
      }, "File must be a PNG, JPG or JPEG"),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    "Passwords do not match"
  );
const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "all", resolver: zodResolver(signupSchema) });
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const formData = new FormData();
    data.avatar = data.avatar["0"];
    for (const key in data) {
      formData.append(key, data[key]);
    }

    dispatch(signup(formData)).then((res) => {
      if (res.payload.success) {
        toast.success("Account Created Successfully");
        navigate("/");
      } else {
        toast.error("Something went wrong, please try again!");
      }
    });
  };

  useEffect(() => {
    dispatch(clearError());
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white my-6 p-8 rounded-lg shadow-[0px_5px_20px_0px_#718096] w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Signup</h2>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="sm:grid sm:grid-cols-2 sm:gap-2"
        >
          <div className="mb-4">
            <Input
              label="First Name"
              name="firstName"
              type="text"
              register={register("firstName")}
              error={errors?.firstName?.message}
              placeholder="Enter First Name"
            />
          </div>
          <div className="mb-4">
            <Input
              label="Last Name"
              type="text"
              name="lastName"
              register={register("lastName")}
              error={errors?.lastName?.message}
              placeholder="Enter Last Name"
            />
          </div>

          <div className="mb-4">
            <Input
              label="Email"
              type="text"
              name="email"
              register={register("email")}
              error={errors?.email?.message}
              placeholder="Enter Email"
            />
          </div>

          <div className="mb-4">
            <Input
              label="Phone Number"
              type="text"
              name="text"
              register={register("phoneNo")}
              error={errors?.phoneNo?.message}
              placeholder="Enter Phone Number"
              onKeyDown={handleKeyPress}
              maxLength={10}
            />
          </div>

          <div className="mb-4">
            <TextArea
              label="Address"
              name="address"
              register={register("address")}
              error={errors?.address?.message}
              placeholder="Enter Address"
            />
          </div>

          <div className="mb-4">
            <Input
              label="Password"
              type="password"
              name="password"
              register={register("password")}
              error={errors?.password?.message}
              placeholder="Enter Password"
            />
          </div>

          <div className="mb-4">
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              register={register("confirmPassword")}
              error={errors?.confirmPassword?.message || errors[""]?.message}
              placeholder="Enter Confirm Password"
            />
          </div>
          <div className="mb-4">
            <Input
              label="Avatar"
              type="file"
              name="avatar"
              register={register("avatar")}
              error={errors?.avatar?.message}
              placeholder="Enter Confirm Password"
            />
          </div>
          <div className="mb-4 col-span-2">
            <Button
              type="submit"
              value="Signup"
              className="bg-blue-500 text-white hover:bg-blue-600 "
            />
          </div>
          <p className="w-full mt-1 h-[5px] text-[#f51f07] text-center col-span-2">
            {auth.error ? (!Array.isArray(auth.error) ? auth.error : "") : ""}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
