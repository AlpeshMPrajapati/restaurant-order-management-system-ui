import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "../../validation/auth.validation";
import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "../../services/auth.services";

const ResetPassword = () => {
  const navigate = useNavigate();
  const {id} = useParams();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({ mode: "all", resolver: zodResolver(resetPasswordSchema) });

  const onSubmit = async (data) => {
    try {
      const response = await resetPassword(id,data);
      console.log(response)
      if (response.success) {
        toast.success("Password reset successfully");
        navigate("/login")
      } else {
        toast.error(
          response.message || "Something went wrong, Please try again!"
        );
      }
    } catch (error) {
      toast.error("Failed to send password reset request, Please try again!");
    }
  };
console.log(errors)
  return (
    <div className="flex items-center justify-center min-h-[90vh] p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-[0px_5px_20px_0px_#718096]">
        <div className="logo w-16 h-16 mx-auto mb-3 flex items-center justify-center">
          <img
            src={require("../../assets/logo.png")}
            alt=""
            className="w-full h-full"
          />
        </div>
        <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-6">
            <Input
              type="password"
              name="password"
              register={register("password")}
              label="New Password"
              maxLength={16}
              placeholder="Enter New Password"
              error={errors?.password?.message}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="mb-6">
            <Input
              type="password"
              name="confirmPassword"
              register={register("confirmPassword")}
              label="Confirm New Password"
              maxLength={16}
              placeholder="Confirm New Password"
              error={errors?.confirmPassword?.message }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <Button
              type="submit"
              value="Reset Password"
              className="w-full px-3 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-md focus:outline-none"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
