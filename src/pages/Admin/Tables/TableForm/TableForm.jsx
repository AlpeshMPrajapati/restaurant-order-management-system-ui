import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../../components/common/Input/Input";
import Button from "../../../../components/common/Button/Button";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import socket from '../../../../services/socket.services'
import { createTable, updateTable } from "../../../../redux/slices/TableSlice";
import toast from "react-hot-toast";
import { handleKeyPress } from "../../../../validation/number.validation";
import RadioButtons from "../../../../components/common/RadioButtons/RadioButtons";
import { createTableSchema } from "../../../../validation/Table.validation";
import { getTableDetailsById } from "../../../../services/table.services";

const TableForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "all",
    resolver: zodResolver(createTableSchema(id ? true : false)),
  });

  const onSubmit = (data) => {
    if (id) {
      data = {
        tableNo: Number(data.tableNo),
        capacity: Number(data.capacity),
        isAvailable: data.is_available === "true",
      };
      dispatch(updateTable({ id, data })).then((res) => {
        socket.emit("fetchAllTables");
        if (res?.payload?.id) {
          toast.success("Table updated successfully");
          navigate("/tables");
        }
      });
    } else {
      dispatch(createTable({ ...data, capacity: Number(data.capacity) })).then(
        (res) => {
          if (res?.payload?.id) {
            socket.emit("fetchAllTables");
            toast.success("Table created successfully");
            navigate("/tables");
          }
        }
      );
    }
  };

  useEffect(() => {
    if (id) {
      getTableDetailsById(id).then((res) => {
        const val = res.is_available.toString();
        const data = {
          tableNo: res.table_no.toString(),
          capacity: res.capacity.toString(),
          is_available: val,
        };
        reset(data);
      });
    }
  }, [id, reset]);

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
            maxLength={2}
            onKeyDown={handleKeyPress}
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
            maxLength={2}
            placeholder="Enter Table Capacity"
            error={errors.capacity?.message}
          />
        </div>

        {id && (
          <div className="mb-4">
            <RadioButtons
              label="Available"
              name="is_available"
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
