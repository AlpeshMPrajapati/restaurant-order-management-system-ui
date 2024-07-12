import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Input from "../../../components/common/Input/Input";
import DropDown from "../../../components/common/DropDown/DropDown";
import axios from "axios";
import Button from "../../../components/common/Button/Button";
import RadioButtons from "../../../components/common/RadioButtons/RadioButtons";
import { useDispatch, useSelector } from "react-redux";
import {
  createCategoryItem,
  getMenuItemById,
  updateCategoryItem,
} from "../../../redux/slices/MenuSlice";
import { handleKeyPress } from "../../../validation/number.validation";
import TextArea from "../../../components/common/TextArea/TextArea";
import { useNavigate, useParams } from "react-router-dom";
import { IoIosRemoveCircleOutline } from "react-icons/io";
import toast from "react-hot-toast";
import { axiosGET } from "../../../services/axios.service";

const productSchema = z.object({
  name: z
    .string({
      required_error: "Product name is required",
      message: "Product name is required",
    })
    .min(3, "Product Name at least 3 character"),
  categoryId: z.string().min(1, "Category is required"),
  price: z
    .string({
      required_error: "Price is required",
      message: "Price is required",
    })
    .min(1, "Please Enter Price"),
  description: z
    .string({
      required_error: "Description is Required",
      message: "Description is Required",
    })
    .min(1, "Description is required"),
  isAvailable: z.string({
    required_error: "isAvailbale is Required",
    message: "isAvailbale is Required",
  }),
  productImage: z
    .instanceof(FileList)
    .refine((file) => {
      return !file || file[0]?.size <= 1024 * 1024 * 3;
    }, "File size must be less than 3MB")
    .refine((file) => {
      return ["image/png", "image/jpg", "image/jpeg"].includes(file[0]?.type);
    }, "File must be a PNG, JPG or JPEG")
    .optional(),
});

const AddProduct = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "all",
    resolver: zodResolver(productSchema),
  });

  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();
  const { id } = useParams();
  const menu = useSelector((state) => state.menu);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const formData = new FormData();
    if (id) {
      if (data && data.productImage && data.productImage[0]) {
        formData.append("id", id);
        data.productImage = data.productImage[0];
        for (const key in data) {
          formData.append(key, data[key]);
        }
        dispatch(updateCategoryItem({ id: id, data: formData })).then((res) => {
          if (res?.payload && res?.payload?.id) {
            toast.success("Item updated successfully");
            navigate("/products");
          }
        });
        console.log(formData);
      } else {
        data.id = id;
        data.url = menu.menuItem.url;
        dispatch(updateCategoryItem({ id, data })).then((res) => {
          if (res?.payload && res?.payload?.id) {
            toast.success("Item updated successfully");
            navigate("/products");
          }
        });
      }
    } else {
      data.productImage = data.productImage[0];
      for (const key in data) {
        formData.append(key, data[key]);
      }
      console.log(formData)
      dispatch(createCategoryItem(formData)).then((res) => {
        console.log(res)
        if (res?.payload?.newMenuItem) {
          toast.success("Item added successfully");
          navigate("/products");
        }
      });
    }
  };

  const handleRemoveImg = () => {
    setData((prev) => ({ ...prev, url: "" }));
  };

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await axiosGET("/categories");
        setCategories(
          res.data.map((item) => ({ id: item.id, name: item.name }))
        );
      } catch (error) {
        console.log(error);
      }
    };
    getCategories();
  }, [dispatch]);

  useEffect(() => {
    if (id) {
      dispatch(getMenuItemById(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (menu.menuItem) {
      const menuData = Object.keys(menu.menuItem).reduce((acc, key) => {
        acc[key] = menu.menuItem[key].toString();
        return acc;
      }, {});

      menuData.categoryId = categories
        .find((item) => item.name === menuData.category_name)
        ?.id.toString();

      menuData.isAvailable = menuData.is_available;
      delete menuData.category_name;
      delete menuData.is_available;

      setData(menuData);
      reset(menuData);
    }
    // eslint-disable-next-line
  }, [menu.menuItem, categories]);

  return (
    <div className="container w-full max-w-[900px] mx-auto p-4">
      <h1 className="text-2xl text-center font-bold mb-4">
        {id ? "Edit Product" : "Add Product"}
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white px-8 pt-6 pb-8 mb-4"
      >
        <div className="mb-4">
          <Input
            label="Product Name"
            name="name"
            id="productName"
            type="text"
            register={register("name")}
            placeholder="Enter Product Name"
            error={errors.name?.message}
          />
        </div>

        {!id && (
          <div className="mb-4">
            <DropDown
              label="Select Category"
              name="categoryId"
              id="categoryId"
              register={register("categoryId")}
              error={errors.categoryId?.message}
              options={["Select Category", ...categories]}
            />
          </div>
        )}

        <div className="mb-4">
          <Input
            label="Price"
            name="price"
            id="price"
            type="text"
            onKeyDown={handleKeyPress}
            register={register("price")}
            error={errors.price?.message}
            placeholder="Enter Price"
          />
        </div>

        <div className="mb-4">
          <TextArea
            label="Description"
            name="description"
            id="description"
            register={register("description")}
            error={errors.description?.message}
            placeholder="Enter Description"
          />
        </div>
        <div className="mb-4">
          {data?.url ? (
            <div>
              <div className="img">
                <img src={menu.menuItem.url} alt="img" width={100} />
              </div>
              <div className="cancel">
                <IoIosRemoveCircleOutline onClick={handleRemoveImg} />
              </div>
            </div>
          ) : (
            <Input
              label="Product Image"
              name="productImage"
              id="image"
              type="file"
              register={register("productImage")}
              error={errors.productImage?.message}
            />
          )}
        </div>

        <div className="mb-4">
          <RadioButtons
            label="Status Available"
            name="isAvailable"
            register={register("isAvailable")}
            radios={[
              { value: "true", label: "Yes" },
              { value: "false", label: "No" },
            ]}
            error={errors.isAvailable?.message}
          />
        </div>

        <div className="flex items-center justify-between">
          <Button
            type="submit"
            value={!id ? "Add Product" : "Edit Product"}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          />
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
