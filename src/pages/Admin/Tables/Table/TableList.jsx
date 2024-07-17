import React, { useEffect, useState } from 'react'
import Table from '../../../../components/common/Table/Table'
import { deleteTable, fetchTables } from '../../../../redux/slices/TableSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const TableList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const table = useSelector((state) => state.table);
  const [data, setData] = useState([]);
console.log(table.tables)
  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "table_no", label: "Table No", link: false },
    { field: "capacity", label: "Capacity", link: false },
    { field: "is_available", label: "Available", link: false },
  ];

  const actions = [
    {
      type:"edit",
      label:"Edit",
      handler:(id)=> navigate(`/table/edit/${id}`)
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        const res = window.confirm("Are you sure, Delete this Item? ");
        if (res) {
          dispatch(deleteTable(id)).then((res) => {
            if (res?.payload?.success) {
              toast.success("Item deleted successfully");
              dispatch(fetchTables());
              navigate("/tables");
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      },
    },
  ];

  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  useEffect(() => {
    const data = table.tables.map((order) => ({
      ...order,
      start_time: new Date(order.start_time).toLocaleTimeString(),
      date: new Date(order.start_time).toLocaleDateString(),
      complete_time: order.complete_time
        ? new Date(order.complete_time).toLocaleTimeString()
        : "Not Completed",
      status_str:
        order.status === -1
          ? "Deleted"
          : order.status === 0
          ? "Pending"
          : order.status === 1
          ? "Completed"
          : "",
    }));
    setData(data);
    // setFilteredData(data);
  }, [table.tables])
  return (
    <div className="max-w-[900px] mx-auto my-5">
      <Table 
        columns={columns}
        data={table.tables}
        linkPrefix="/table/edit"
        actions={actions}
        prefix={"/tables/table"}
      />
    </div>
  )
}

export default TableList