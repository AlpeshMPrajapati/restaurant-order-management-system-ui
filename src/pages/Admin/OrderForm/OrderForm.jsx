import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { AiOutlineDelete, AiOutlinePlus } from "react-icons/ai";
import { createOrderSchema } from "../../../validation/order.validation";
import DropDown from "../../../components/common/DropDown/DropDown";
import Input from "../../../components/common/Input/Input";
import { useNavigate, useParams } from "react-router-dom";
import { getOrderById, updateOrder } from "../../../services/order.services";
import { getTypesByItemId } from "../../../services/types.service";
import { getCategoryItems } from "../../../services/product.services";
import { handleKeyPress } from "../../../validation/number.validation";
import toast from "react-hot-toast";
import socket from "../../../services/socket.services";
import NotFound from "../../../components/common/NotFound/NotFound";
import { useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
const OrderForm = () => {
  const { id } = useParams();
  const [categoryItems, setCategoryItems] = useState([]);
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const [permission, setPermission] = useState(false);
  const token = auth.user?.token;
  let decoded;
  if (token) {
    decoded = jwtDecode(token);
  }

  const addItem = () => {
    append({
      item_id: "",
      type_id: "",
      quantity: "1",
      price: 0,
      initial_price: 0,
      types: [],
    });
  };

  useEffect(() => {
    const checkEditPermission = () => {
      socket.emit("check_permission", id);
    };

    checkEditPermission();

    const intervalId = setInterval(checkEditPermission, 60000);

    socket.on("permission", (data) => {
      setPermission(data.allowed);
    });

    return () => {
      clearInterval(intervalId);
      socket.off("permission");
    };
    //eslint-disable-next-line
  }, []);

  const handleItemChange = async (index, itemId) => {
    const updatedItems = getValues("orderItems");
    if (!itemId) {
      updatedItems[index] = {
        ...updatedItems[index],
        types: [],
        type_id: "",
        quantity: "0",
        price: 0,
        initial_price: 0,
      };
    } else {
      const itemTypesRes = await getTypesByItemId(itemId);
      const item = categoryItems.find(
        (catItem) => catItem.id === Number(itemId)
      );
      const initialPrice = item ? item.price : 0;

      updatedItems[index] = {
        ...updatedItems[index],
        types: itemTypesRes.data.types || [],
        type_id: "",
        quantity: "1",
        initial_price: initialPrice,
        price: initialPrice,
      };
    }

    replace(updatedItems);
  };

  const onSubmit = (data) => {
    updateOrder(id, data)
      .then((res) => {
        toast.success("order updated successfully!");
        socket.emit("sendNotificationToUser", id);
        socket.emit(`fetchOrder`, id);
        navigate("/orders");
      })
      .catch((err) => toast.error(err.message));
  };

  const {
    register,
    formState: { errors },
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
  } = useForm({
    mode: "all",
    resolver: zodResolver(createOrderSchema(permission, decoded?.roleId)),
    defaultValues: {
      status: "0",
      orderItems: [],
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: "orderItems",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoryItemsRes = await getCategoryItems();
        const items = categoryItemsRes.data.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          initial_price: item.price,
        }));
        setCategoryItems(items);

        const orderRes = await getOrderById(id);
        if (orderRes.success) {
          const typesPromises = orderRes.data.order_items.map(async (item) => {
            const itemTypesRes = await getTypesByItemId(item.item_id);
            return itemTypesRes.data;
          });

          const types = await Promise.all(typesPromises);
          const items = orderRes.data.order_items.map((item) => ({
            id: item.id,
            quantity: item.quantity.toString(),
            price: item.price * item.quantity,
            item_id: item.item_id.toString(),
            type_id: item?.type_id?.toString() || "-",
            initial_price:
              categoryItems.find((catItem) => catItem.id === item.item_id)
                ?.price || 0,
            types:
              types.find((type) => type.item_id === item.item_id)?.types || [],
          }));

          replace(items);
          setValue("status", orderRes.data.status.toString());
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [id]);

  const watchItems = watch("orderItems");
  const totalPrice = watchItems.reduce(
    (acc, item) => acc + (Number(item.price) || 0),
    0
  );

  if ((!permission && decoded?.roleId !== 2) || !token) {
    return <NotFound />;
  }
  const adminPermission = decoded?.roleId === 2;

  return (
    <div className="p-4 max-w-[990px] mx-auto">
      <h2 className="text-2xl font-bold">Order Form</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
        {adminPermission && (
          <div className="mb-6 w-5/12">
            <DropDown
              label="Order Status"
              name="status"
              id="status"
              options={[
                { id: "0", name: "Pending" },
                { id: "1", name: "Completed" },
                { id: "-1", name: "Cancelled" },
              ]}
              register={register("status")}
              error={errors.status?.message}
            />
          </div>
        )}
        {permission && (
          <>
            <div>
              <p>Order Items</p>
              <div>
                {fields.map((item, index) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-5 mb-6"
                  >
                    <div className="mb-6">
                      <DropDown
                        label="Item"
                        name={`orderItems.${index}.item_id`}
                        id={`item_id`}
                        options={[
                          { id: "", name: "Select Item" },
                          ...categoryItems,
                        ]}
                        register={register(`orderItems.${index}.item_id`, {
                          onChange: (e) =>
                            handleItemChange(index, e.target.value),
                        })}
                        error={errors.orderItems?.[index]?.item_id?.message}
                      />
                    </div>

                    <div className="mb-6">
                      { watchItems[index]?.types.length>0 ? 
                        <DropDown
                          label="Type"
                          name={`orderItems.${index}.type_id`}
                          id={`items[${index}].type_id`}
                          options={[
                            { id: "", name: "Select Type" },
                            ...(watchItems[index]?.types || []).map((type) => ({
                              id: type.id,
                              name: type.type,
                            })),
                          ]}
                          register={register(`orderItems.${index}.type_id`)}
                          error={errors.orderItems?.[index]?.type_id?.message}
                        /> : (
                          <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">Type</label>
                            <p className="border py-2 rounded-lg px-2 bg-gray-300">not available</p>
                          </div>
                        )
                      }
                    </div>

                    <div className="mb-6">
                      <Input
                        label="Quantity"
                        name={`orderItems.${index}.quantity`}
                        id={`quantity`}
                        type="text"
                        maxLength={2}
                        onKeyDown={handleKeyPress}
                        register={register(`orderItems.${index}.quantity`, {
                          onChange: (e) => {
                            const quantity = parseInt(
                              Number(e.target.value) || 0,
                              10
                            );
                            const itemId = getValues(
                              `orderItems.${index}.item_id`
                            );

                            const initialPrice = categoryItems.find(
                              (catItem) => catItem.id === Number(itemId)
                            ).price;

                            setValue(
                              `orderItems.${index}.price`,
                              initialPrice * quantity
                            );
                          },
                        })}
                        error={errors.orderItems?.[index]?.quantity?.message}
                        placeholder="Enter Quantity"
                      />
                    </div>

                    <div className="mb-6">
                      <Input
                        label="Price"
                        name={`orderItems.${index}.price`}
                        id={`items[${index}].price`}
                        type="number"
                        readOnly
                        register={register(`orderItems.${index}.price`)}
                        error={errors.orderItems?.[index]?.price?.message}
                        placeholder="Enter Price"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500"
                    >
                      <AiOutlineDelete size={24} />
                    </button>
                  </div>
                ))}
              </div>
              <div>
                <button
                  type="button"
                  onClick={addItem}
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded flex items-center"
                >
                  <AiOutlinePlus size={24} className="mr-2" />
                  Add Item
                </button>
              </div>
            </div>
            <div className="mt-4 font-bold text-xl">
              Total Price: ₹{totalPrice}
            </div>
          </>
        )}
        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
