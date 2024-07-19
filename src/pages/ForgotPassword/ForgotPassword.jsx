import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../../validation/auth.validation";
import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import toast from "react-hot-toast";
import { sendLink } from "../../services/auth.services";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({ mode: "all", resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (data) => {
    try {
      toast.loading("Loading...", {
        position: "top-center",
      });
      const response = await sendLink(data);
      if (response.success) {
        toast.dismiss();
        toast.success("Password reset link sent to your email", {
          position: "top-center",
        });
        navigate("/login");
      } else {
        toast.dismiss();
        toast.error(
          response.message || "Something went wrong, Please try again!",
          {
            position: "top-center",
          }
        );
      }
    } catch (error) {
      // toast.dismiss();
      toast.error("Failed to send password reset link, Please try again!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-[0px_5px_20px_0px_#718096] w-full max-w-md">
        <div className="logo w-16 h-16 mx-auto mb-3 flex items-center justify-center">
          <img
            src={require("../../assets/logo.png")}
            alt=""
            className="w-full h-full"
          />
        </div>
        <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-6">
            <Input
              type="text"
              name="email"
              register={register("email")}
              label="Email"
              maxLength={50}
              placeholder="Enter Email"
              error={errors?.email?.message}
            />
          </div>
          <div className="mb-4">
            <Button
              type="submit"
              value="Send Reset Link"
              className="bg-blue-500 text-white hover:bg-blue-600"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
