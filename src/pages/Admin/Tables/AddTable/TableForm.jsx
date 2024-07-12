import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../../components/common/Input/Input";
import Button from "../../../../components/common/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import {
  fetchTableById,
  createTable,
  updateTable,
} from "../../../../redux/slices/TableSlice";
import toast from "react-hot-toast";
import { handleKeyPress } from "../../../../validation/number.validation";
import RadioButtons from "../../../../components/common/RadioButtons/RadioButtons";

const tableSchema = z.object({
  tableNo: z
    .string({
      required_error: "Table number is required",
      message: "Table number is required",
    })
    .min(1, "Table number is required"),
  capacity: z
    .string({
      required_error: "Capacity is required",
      message: "Capacity is required",
    })
    .min(1, "Capacity must be at least 1")
    .max(100, "Capacity must be at most 100"),
    is_available: z.string({
      required_error:"status is required",
      message:"status is required"
    }).optional()
});

const TableForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const table = useSelector((state) => state.table);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "all",
    resolver: zodResolver(tableSchema),
    defaultValues: {
      tableNo: "",
      capacity: "1",
    },
  });

  const onSubmit = (data) => {
    if (id) {
      dispatch(updateTable({ id, data })).then((res) => {
        if (res?.payload?.id) {
          toast.success("Table updated successfully");
          navigate("/tables");
        }
      });
    } else {
      dispatch(createTable({ ...data, capacity: Number(data.capacity) })).then(
        (res) => {
          console.log(res);
          if (res?.payload?.id) {
            toast.success("Table created successfully");
            navigate("/tables");
          }
        }
      );
    }
  };
  console.log(errors);
  useEffect(() => {
    if (id) {
      dispatch(fetchTableById(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (table.table) {
      const val = table.table?.is_available.toString();
      reset({
        tableNo: table.table.table_no,
        capacity: table.table.capacity,
        is_available: val
      });
    }
  }, [table.table, reset]);

  return (
    <div className="container w-full max-w-[600px] mx-auto p-4">
      <h1 className="text-2xl text-center font-bold mb-4">
        {id ? "Edit Table" : "Add Table"}
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white px-8 pt-6 pb-8 mb-4 shadow-lg rounded"
      >
        <div className="mb-4">
          <Input
            label="Table Number"
            name="tableNo"
            id="number"
            type="text"
            register={register("tableNo")}
            placeholder="Enter Table Number"
            error={errors.tableNo?.message}
          />
        </div>

        <div className="mb-4">
          <Input
            label="Capacity"
            name="capacity"
            id="capacity"
            type="text"
            onKeyDown={handleKeyPress}
            register={register("capacity")}
            maxLength="2"
            placeholder="Enter Table Capacity"
            error={errors.capacity?.message}
          />
        </div>

        {id && (
          <div className="mb-4">
            <RadioButtons
              label="Available"
              name="is_available"
              value={table.table?.is_available.toString()}
              register={register("is_available")}
              radios={[
                { label: "Yes", value: "true" },
                { label: "No", value: "false" },
              ]}
              error={errors.is_available?.message}
            />
          </div>
        )}

        <div className="flex items-center justify-between">
          <Button
            type="submit"
            value={id ? "Update Table" : "Create Table"}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          />
        </div>
      </form>
    </div>
  );
};

export default TableForm;
