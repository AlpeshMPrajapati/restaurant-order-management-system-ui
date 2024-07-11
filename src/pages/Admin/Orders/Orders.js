import React, { useEffect, useState } from "react";
import Table from "../../../components/common/Table/Table";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteOrder, fetchOrders } from "../../../redux/slices/OrderSlice";
import toast from "react-hot-toast";

const Orders = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const order = useSelector((state) => state.order);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "user_id", label: "User Id", link: false },
    { field: "table_id", label: "Table No", link: false },
    { field: "total", label: "Total Amount", link: false },
    { field: "date", label: "Date", link: false },
    { field: "start_time", label: "Placed At", link: false },
    { field: "status_str", label: "Status", link: false },
    { field: "complete_time", label: "Completed At", link: false },
  ];

  const actions = [
    {
      type:"edit",
      label:"Edit",
      handler:(id)=> navigate(`/order/edit/${id}`)
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        const res = window.confirm("Are you sure, Delete this Item? ");
        if (res) {
          dispatch(deleteOrder(id)).then((res) => {
            if (res?.payload?.success) {
              toast.success("Item deleted successfully");
              navigate("/products");
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      },
    },
  ];

  const handleSearch = () => {
    if (search.trim()) {
      const dat = data.filter(
        (item) =>
          item.id === Number(search.trim()) ||
          item.user_id === Number(search.trim()) ||
          item.table_id === Number(search.trim()) ||
          item.total === Number(search.trim())
      );
      console.log(dat);
      setFilteredData(dat);
    }
  };

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  useEffect(() => {
    const data = order.orders.map((order) => ({
      ...order,
      start_time: new Date(order.start_time).toLocaleTimeString(),
      date: new Date(order.start_time).toLocaleDateString(),
      complete_time: order.complete_time
        ? new Date(order.complete_time).toLocaleTimeString()
        : "Not Completed",
      status_str:
        order.status === -1
          ? "Cancelled"
          : order.status === 0
          ? "Pending"
          : order.status === 1
          ? "Completed"
          : "",
    }));
    setData(data);
    setFilteredData(data);
  }, [order.orders]);

  return (
    <div className="max-w-[990px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Items</h2>
      <div className="w-full search flex items-center gap-2 py-2">
        <div>
          <input
            type="text"
            name="search"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border py-1 px-2 rounded-sm"
            placeholder="search"
          />
        </div>
        <div className="btn">
          <button
            className="bg-gray-700 text-white px-4 py-1 rounded-sm"
            onClick={handleSearch}
          >
            search
          </button>
        </div>
      </div>
      <div>
        <Table
          columns={columns}
          data={filteredData}
          linkPrefix={"/order/edit"}
          actions={actions}
        />
      </div>
    </div>
  );
};

export default Orders;
