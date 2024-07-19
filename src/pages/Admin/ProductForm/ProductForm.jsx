import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../components/common/Input/Input";
import DropDown from "../../../components/common/DropDown/DropDown";
import Button from "../../../components/common/Button/Button";
import RadioButtons from "../../../components/common/RadioButtons/RadioButtons";
import { useDispatch } from "react-redux";
import {
  createCategoryItem,
  updateCategoryItem,
} from "../../../redux/slices/MenuSlice";
import { handleKeyPress } from "../../../validation/number.validation";
import TextArea from "../../../components/common/TextArea/TextArea";
import { useNavigate, useParams } from "react-router-dom";
import { IoIosRemoveCircleOutline } from "react-icons/io";
import toast from "react-hot-toast";
import { axiosGET } from "../../../services/axios.services";
import { createProductSchema } from "../../../validation/product.validation";
import { getCategoryItemById } from "../../../services/product.services";
import Select from "react-select";
import { getTypes } from "../../../services/types.service";
import socket from "../../../services/socket.services";

const ProductForm = () => {
  const [formData, setFormData] = useState([]);
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const [options, setOptions] = useState([]);
  const [img, setImg] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({
    mode: "all",
    resolver: zodResolver(createProductSchema(id ? true : false)),
  });

  const onSubmit = (data) => {
    const newFormData = new FormData();
    if (id) {
      if (data && data.productImage && data.productImage[0]) {
        newFormData.append("id", id);
        data.productImage = data.productImage[0];
        for (const key in data) {
          if (Array.isArray(data[key])) {
            newFormData.append(key, JSON.stringify(data[key]));
          } else {
            newFormData.append(key, data[key]);
          }
        }
        toast.loading("Loading...", {
          position: "top-center",
        });
        dispatch(updateCategoryItem({ id: id, data: newFormData })).then(
          (res) => {
            if (res?.payload && res?.payload?.id) {
              toast.dismiss();
              toast.success("Item updated successfully");
              socket.emit("fetchProduct", id);
              navigate("/products");
            }
          }
        );
      } else {
        data.id = id;
        data.url = formData.url;
        data.types = JSON.stringify(data.types);
        toast.loading("Loading...", {
          position: "top-center",
        });
        dispatch(updateCategoryItem({ id, data })).then((res) => {
          if (res?.payload && res?.payload?.id) {
            toast.dismiss();
            toast.success("Item updated successfully");
            socket.emit("fetchProduct", id);
            navigate("/products");
          }
        });
      }
    } else {
      data.productImage = data.productImage[0];
      for (const key in data) {
        if (Array.isArray(data[key])) {
          newFormData.append(key, JSON.stringify(data[key]));
        } else {
          newFormData.append(key, data[key]);
        }
      }
      toast.loading("Loading...", {
        position: "top-center",
      });
      dispatch(createCategoryItem(newFormData)).then((res) => {
        if (res?.payload?.newMenuItem) {
          toast.success("Item added successfully");
          toast.dismiss();
          socket.emit("fetchProducts");
          navigate("/products");
        }
      });
    }
  };

  const handleRemoveImg = () => {
    setImg(null);
    setFormData((prev) => ({ ...prev, url: "" }));
  };

  const getCategories = async () => {
    try {
      const res = await axiosGET("/categories");
      const categories = res.data.map((item) => ({
        id: item.id,
        name: item.name,
      }));

      return categories;
    } catch (error) {
      return error;
    }
  };

  useEffect(() => {
    getCategories().then((res) => {
      setCategories(res);
    });
    getTypes().then((res) => {
      if (res.success) {
        const types = res.data.map((type) => ({
          label: type.type,
          value: type.id,
        }));
        setOptions(types);
      }
    });
  }, []);

  useEffect(() => {
    if (id) {
      getCategoryItemById(id).then(async (res) => {
        const categories = await getCategories();
        const menuData = Object.keys(res.data).reduce((acc, key) => {
          if (Array.isArray(res.data[key])) {
            acc[key] = res.data[key].map((item) => ({
              label: item.type,
              value: item.id,
            }));
          } else {
            acc[key] = res.data[key].toString();
          }
          return acc;
        }, {});
        menuData.categoryId = categories
          .find((item) => item.name === menuData.category_name)
          ?.id.toString();

        menuData.isAvailable = menuData.is_available;
        setFormData(menuData);
        reset(menuData);
      });
    }
    // eslint-disable-next-line
  }, [id]);

  return (
    <div className="container w-full mx-auto p-4">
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
            maxLength={50}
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
              options={[{ id: "", name: "Select Category" }, ...categories]}
            />
          </div>
        )}

        <div className="mb-4">
          <Input
            label="Price"
            name="price"
            id="price"
            type="text"
            maxLength={7}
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
            maxLength={500}
            register={register("description")}
            error={errors.description?.message}
            placeholder="Enter Description"
          />
        </div>
        <div className="mb-4">
          {img || formData?.url ? (
            <div>
              <div className="img">
                <img
                  src={formData?.url || URL.createObjectURL(img)}
                  alt="img"
                  width={100}
                />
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
              accept=".jpg,.png,.jpeg"
              register={register("productImage", {
                onChange: (e) => {
                  if (e.target?.files[0]?.size < 1000000) {
                    setImg(e.target.files[0]);
                  } else {
                    toast.error("Image size should be less than 1MB.");
                    //clear file
                    e.target.value = "";
                    setImg(null);
                  }
                },
              })}
              error={errors.productImage?.message}
            />
          )}
        </div>

        <div className="mb-4">
          <div className="mb-2">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Types
            </label>
          </div>
          <Controller
            control={control}
            name="types"
            render={({ field: { onChange, onBlur, value, name, ref } }) => (
              <Select
                options={options}
                onChange={onChange}
                isMulti={true}
                onBlur={onBlur}
                value={value}
                name={name}
                ref={ref}
              />
            )}
          />
          <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
            {errors.types?.message && "*" + errors.types?.message}
          </p>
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

export default ProductForm;
