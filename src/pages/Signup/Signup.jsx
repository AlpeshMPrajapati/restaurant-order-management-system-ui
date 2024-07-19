// Signup.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/common/Input/Input";
import TextArea from "../../components/common/TextArea/TextArea";
import Button from "../../components/common/Button/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { handleKeyPress } from "../../validation/number.validation";
import toast from "react-hot-toast";
import { signupSchema } from "../../validation/auth.validation";
import { signup } from "../../services/auth.services";
import { clearError } from "../../redux/slices/AuthSlice";
import { IoIosRemoveCircleOutline } from "react-icons/io";

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "all", resolver: zodResolver(signupSchema) });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [img, setImg] = useState(null);

  const handleRemoveImg = () => {
    setImg(null);
    // setFormData((prev) => ({ ...prev, url: "" }));
  };

  const onSubmit = (data) => {
    const formData = new FormData();
    data.avatar = data.avatar["0"];
    for (const key in data) {
      formData.append(key, data[key]);
    }

    signup(formData).then((res) => {
      if (res.success) {
        toast.success("Account Created Successfully");
        navigate("/login");
      } else {
        toast.error(res?.message || "Something went wrong!");
      }
    });
  };

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white my-6 p-8 rounded-lg shadow-[0px_5px_20px_0px_#718096] w-full max-w-3xl">
      <div className="logo w-16 h-16 mx-auto mb-3 flex items-center justify-center">
          <img src={require("../../assets/logo.png")} alt="" className="w-full h-full"/>
        </div>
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
              maxLength={50}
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
              maxLength={50}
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
              maxLength={50}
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
              maxLength={200}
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
              maxLength={16}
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
              maxLength={16}
              register={register("confirmPassword")}
              error={errors?.confirmPassword?.message || errors[""]?.message}
              placeholder="Enter Confirm Password"
            />
          </div>
          <div className="mb-4">
            {img ? (
              <div>
                <div className="w-[70px] h-[70px] rounded-full overflow-hidden">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="img"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="cancel">
                  <IoIosRemoveCircleOutline onClick={handleRemoveImg} />
                </div>
              </div>
            ) : (
              <Input
                label="Avatar"
                type="file"
                accept=".jpg,.png,.jpeg"
                name="avatar"
                register={register("avatar", {
                  onChange: (e) => {
                    if (e.target?.files[0]?.size < 1000000) {
                      setImg(e.target.files[0]);
                    }
                    else{
                      toast.error("Image size should be less than 1MB.");
                      //clear file
                      e.target.value = "";
                      setImg(null);
                    }
                  },
                })}
                error={errors?.avatar?.message}
                placeholder="Enter Confirm Password"
              />
            )}
          </div>
          <div className="mb-4 col-span-2">
            <Button
              type="submit"
              value="Signup"
              className="bg-blue-500 text-white hover:bg-blue-600 "
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
