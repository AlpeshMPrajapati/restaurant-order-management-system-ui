import React, { useEffect, useState } from "react";
import Table from "../../../../components/common/Table/Table";
import { deleteTable, fetchTables } from "../../../../redux/slices/TableSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { deleteType, getAllTypes } from "../../../../redux/slices/TypeSlice";

const Types = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const type = useSelector((state) => state.type);
  const [data, setData] = useState([]);

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "type", label: "Type Name", link: false },
  ];

  const actions = [
    {
      type: "edit",
      label: "Edit",
      handler: (id) => navigate(`/type/edit/${id}`),
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        const res = window.confirm("Are you sure, Delete this Item? ");
        if (res) {
          dispatch(deleteType(id)).then((res) => {
            if (res?.payload?.success) {
              toast.success("Item deleted successfully");
              dispatch(getAllTypes());
              navigate("/types");
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      },
    },
  ];

  useEffect(() => {
    dispatch(getAllTypes());
  }, [dispatch]);

  useEffect(() => {
    const data = type.types;
    setData(data);
  }, [type.types]);
  return (
    <div className="max-w-[900px] mx-auto my-5">
      <Table
        columns={columns}
        data={type.types}
        linkPrefix="/types/edit"
        actions={actions}
        prefix={"/types/type"}
      />
    </div>
  );
};

export default Types;
