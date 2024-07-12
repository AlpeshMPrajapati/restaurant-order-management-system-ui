import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { orderSchema } from "../../../validation/order.validation";
import DropDown from "../../../components/common/DropDown/DropDown";
import Input from "../../../components/common/Input/Input";
import { useParams } from "react-router-dom";
import { getOrderById } from "../../../services/order.services";
import { getTypesByItemId } from "../../../services/types.service";
import { getCategoryItems } from "../../../services/product.services";

const OrderForm = () => {
  const { id } = useParams();
  const [order, setOrder] = useState({});
  const [categoryItems, setCategoryItems] = useState([]);
  const {
    register,
    formState: { errors },
    control,
    handleSubmit,
  } = useForm({
    mode: "all",
    resolver: zodResolver(orderSchema),
    defaultValues: {
      status: order.status,
      orderItems: order.orderItems || [],
    },
  });
  const { fields, append, remove, replace } = useFieldArray({
    control: control,
    name: "orderItems",
  });

  const addItem = () => {
    append({ item_id: "", type_id: "", quantity: 0, price: 0, types: [] });
  };

  useEffect(() => {
    getCategoryItems().then((res) => {
      const items = res.data.map((item) => ({
        id: item.id,
        name: item.name,
      }));
      setCategoryItems(items);
    });
    getOrderById(id).then(async (res) => {
      if (res.success) {
        const types = await Promise.all(
          res.data.order_items.map(async (item) => {
            const itemTypes = await getTypesByItemId(item.item_id);
            return itemTypes.data;
          })
        );

        const items = res.data.order_items.map((item, index) => ({
          quantity: item.quantity,
          price: item.price,
          item_id: item.item_id,
          type_id: item.type_id,
          types: types.find((type) => type.item_id === item.item_id).types,
        }));
        const order = { status: res.data.status, orderItems: items };
        replace(order.orderItems);
        setOrder(order);
      }
    });
  }, [id, replace]);

  return (
    <div className="p-4 max-w-[990px] mx-auto">
      <h2 className="text-2xl font-bold">Order Form</h2>
      <form
        onSubmit={handleSubmit((data) => console.log(data))}
        className="mt-4"
      >
        <div className="mb-4 w-5/12 ">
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
        {
          <div>
            <p>Order Items</p>
            <div>
              {fields.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-5"
                >
                  {console.log(item)}
                  <div className="mb-4">
                    <DropDown
                      label="Item"
                      name={`orderItems.${index}.item_id`}
                      id={`item_id`}
                      options={[
                        { id: "", name: "Select Item" },
                        ...categoryItems,
                      ]}
                      register={register(`orderItems.${index}.item_id`)}
                      error={errors.orderItems?.[index]?.item_id?.message}
                    />
                  </div>

                  <div className="mb-4">
                    <DropDown
                      label="Type"
                      name={`orderItems.${index}.type_id`}
                      id={`items[${index}].type_id`}
                      options={
                        order.orderItems && [
                          { id: "", name: "Select Type" },
                          ...order.orderItems[index].types
                            .map((type) => ({
                              id: type.id,
                              name: type.type,
                            }))
                            .flat(),
                        ]
                      }
                      register={register(`orderItems.${index}.type_id`)}
                      error={errors.orderItems?.[index]?.type_id?.message}
                    />
                  </div>

                  <div className="mb-4">
                    <Input
                      label="Quantity"
                      name={`orderItems.${index}.quantity`}
                      id={`quantity`}
                      type="text"
                      register={register(`orderItems.${index}.quantity`)}
                      error={errors.orderItems?.[index]?.quantity?.message}
                      placeholder="Enter Quantity"
                    />
                  </div>

                  <div className="mb-4">
                    <Input
                      label="Price"
                      name={`orderItems.${index}.price`}
                      id={`items[${index}].price`}
                      type="text"
                      readOnly
                      register={register(`orderItems.${index}.price`)}
                      error={errors.orderItems?.[index]?.price?.message}
                      placeholder="Enter Price"
                    />
                  </div>

                  <button onClick={() => remove(index)}>Delete</button>
                </div>
              ))}
            </div>
            <div colSpan="5">
              <button onClick={() => addItem()}>Add Item</button>
            </div>
          </div>
        }
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default OrderForm;
