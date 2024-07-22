import React, { useEffect, useState } from "react";
import Table from "../../../components/common/Table/Table";
import { useNavigate } from "react-router-dom";
import { getOrders } from "../../../services/order.services";
import socket from "../../../services/socket.services";
import toast from "react-hot-toast";

const Orders = () => {
  const navigate = useNavigate();
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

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
      type: "view",
      label: "View",
      handler: (id) => navigate(`/order/view/${id}`),
    },
  ];

  const fetchData = async () => {
    toast.loading("Loading...",{position:"top-center"})
    const res = await getOrders(searchTerm);
    toast.dismiss()
    setFilteredData(res);
  };

  useEffect(() => {
    const searchHandler = setTimeout(() => {
      fetchData();
    }, 500);

    return () => {
      clearTimeout(searchHandler);
    };
  }, [searchTerm]);

  useEffect(() => {
    socket.on("fetchOrders", async () => {
      await fetchData();
    });
  }, []);

  return (
    <div className="max-w-[990px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Items</h2>

      <>
        <div className="search">
          <div className="w-full search flex items-center gap-2 py-2 ml-1">
            <input
              type="text"
              name="search"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border py-1 px-2 rounded-sm"
              placeholder="search"
            />
          </div>
        </div>
        {filteredData.length > 0 ? (
          <div>
            <Table
              columns={columns}
              data={filteredData}
              linkPrefix={"/order/edit"}
              actions={actions}
              prefix={"/orders/order"}
            />
          </div>
        ) : (
          <p className="text-center py-4 text-red-600  text-xl">
            No Data Found!
          </p>
        )}
      </>
    </div>
  );
};

export default Orders;
