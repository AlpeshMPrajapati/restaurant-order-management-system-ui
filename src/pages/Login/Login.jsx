// Login.js
import React, { useEffect } from "react";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { clearError, login } from "../../redux/slices/AuthSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "../../validation/auth.validation";

const Login = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({ mode: "all", resolver: zodResolver(loginSchema) });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    dispatch(login(data)).then((res) => {
      if (res.payload?.success) {
        console.log(res)
        localStorage.setItem("token",res.payload.data.token)
        toast.success("login successfully");
        navigate("/");
      } else {
        toast.error(res?.payload || "Something went wrong, Please try again!");
      }
    });
  };

  useEffect(() => {
    dispatch(clearError());
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-[0px_5px_20px_0px_#718096] w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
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
          <div className="mb-6">
            <Input
              type="password"
              name="password"
              register={register("password")}
              label="Password"
              maxLength={16}
              placeholder="Enter Password"
              error={errors?.password?.message}
            />
          </div>
          <div className="mb-4">
            <Button
              type="submit"
              value="Login"
              className="bg-blue-500 text-white hover:bg-blue-600"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
