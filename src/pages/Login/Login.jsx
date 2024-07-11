// Login.js
import React, { useEffect } from "react";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { clearError, login } from "../../redux/slices/AuthSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const Login = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({ mode: "all", resolver: zodResolver(loginSchema) });
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    dispatch(login(data)).then((res) => {
      if (res.payload.success) {
        toast.success("login successfully");
        navigate("/");
      } else {
        toast.error(res.payload);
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
              error={errors?.email?.message}
            />
          </div>
          <div className="mb-6">
            <Input
              type="password"
              name="password"
              register={register("password")}
              label="Password"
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
          <p className="w-full mt-1 h-[5px] text-[#f51f07] text-center">
            {auth.error ? (!Array.isArray(auth.error) ? auth.error : "") : ""}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
