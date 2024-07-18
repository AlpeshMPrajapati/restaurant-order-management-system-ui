import React, { useEffect, useState } from "react";
import { getOrdersForUser } from "../../services/order.services";
import { useSelector } from "react-redux";
import Table from "../../components/common/Table/Table";
import { useNavigate } from "react-router-dom";
import socket from "../../services/socket.services";

const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "date", label: "Order Date", link: false },
    { field: "total", label: "Total Amount", link: false },
    { field: "status", label: "Status", link: false },
  ];

  const actions = [
    {
      label: "View Details",
      type: "view",
      handler: (id) => navigate(`/order/view/${id}`),
    },
  ];

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrdersForUser(auth.user.userDetail.id);
        if (!data?.success) {
          localStorage.removeItem("token");
          // navigate("/login")
          throw data.message;
        }
        const order = data?.data?.map((order) => ({
          id: order.id,
          date: new Date(order.created_at).toLocaleDateString(),
          total: order.total,
          status:
            order.status === 0
              ? "Pending"
              : order.status === 1
              ? "Completed"
              : "Cancelled",
        }));
        setOrders(order);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    socket.on("fetchOrders", async () => {
      await fetchOrders();
    });

    fetchOrders();
  }, [auth.user.userDetail?.id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 my-5 border shadow-md max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Orders</h2>
      {orders?.length > 0 ? (
        <Table
          columns={columns}
          data={orders}
          actions={actions}
          linkPrefix={"/user/view"}
          prefix={"/orders/user/order"}
        />
      ) : (
        <p className="text-center py-4 text-red-600  text-xl">No Data Found!</p>
      )}
    </div>
  );
};

export default UserOrders;
