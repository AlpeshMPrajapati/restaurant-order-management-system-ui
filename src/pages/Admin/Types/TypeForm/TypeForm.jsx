import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../../components/common/Input/Input";
import Button from "../../../../components/common/Button/Button";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { typeSchema } from "../../../../validation/type.validation";
import { getTypeById } from "../../../../services/types.service";
import { createType, updateType } from "../../../../redux/slices/TypeSlice";

const TypeForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    mode: "all",
    resolver: zodResolver(typeSchema),
    defaultValues: {
      type: "",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
    if (id) {
      dispatch(updateType({ id, data:data.type })).then((res) => {
        console.log(res);
        if (res?.payload?.success) {
          toast.success("Type updated successfully");
          navigate("/types");
        }
      });
    } else {
      dispatch(createType(data)).then((res) => {
        console.log(res);
        if (res?.payload?.id) {
          toast.success("Table created successfully");
          navigate("/tables");
        }
      });
    }
  };

  useEffect(() => {
    if (id) {
      getTypeById(id).then((res) => {
        if (res?.success) {
          setValue("type", res.data.type);
        }
      });
    }
  }, [id]);

  return (
    <div className="container w-full max-w-[600px] mx-auto p-4">
      <h1 className="text-2xl text-center font-bold mb-4">
        {id ? "Edit Type" : "Add Type"}
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white px-8 pt-6 pb-8 mb-4 shadow-lg rounded"
      >
        <div className="mb-4">
          <Input
            label="Type Name"
            name="type"
            id="type"
            type="text"
            register={register("type")}
            placeholder="Enter Type Name"
            error={errors.type?.message}
          />
        </div>

        <div className="flex items-center justify-between">
          <Button
            type="submit"
            value={id ? "Update Type" : "Create Type"}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          />
        </div>
      </form>
    </div>
  );
};

export default TypeForm;
