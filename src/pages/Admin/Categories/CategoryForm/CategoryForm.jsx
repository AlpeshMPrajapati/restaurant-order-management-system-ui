import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../../components/common/Input/Input";
import Button from "../../../../components/common/Button/Button";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { categorySchema } from "../../../../validation/category.validation";
import { getCategoryById } from "../../../../services/category.services";
import { createCategory, updateCategory } from "../../../../redux/slices/MenuSlice";

const CategoryForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    mode: "all",
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
    if (id) {
      dispatch(updateCategory({ id, data: data.name })).then((res) => {
        console.log(res);
        if (res?.payload?.id) {
          toast.success("Category updated successfully");
          navigate("/categories");
        }
      });
    } else {
      dispatch(createCategory(data)).then((res) => {
        console.log(res);
        if (res?.payload?.id) {
          toast.success("Category created successfully");
          navigate("/categories");
        }
      });
    }
  };

  useEffect(() => {
    if (id) {
      getCategoryById(id).then((res) => {
        if (res?.success) {
          setValue("name", res.data.name);
        }
      });
    }
  }, [id]);

  return (
    <div className="container w-full max-w-[600px] mx-auto p-4">
      <h1 className="text-2xl text-center font-bold mb-4">
        {id ? "Edit Category" : "Add Category"}
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white px-8 pt-6 pb-8 mb-4 shadow-lg rounded"
      >
        <div className="mb-4">
          <Input
            label="Category Name"
            name="name"
            id="name"
            type="text"
            register={register("name")}
            placeholder="Enter Category Name"
            error={errors.name?.message}
          />
        </div>

        <div className="flex items-center justify-between">
          <Button
            type="submit"
            value={id ? "Update Category" : "Create Category"}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          />
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;
