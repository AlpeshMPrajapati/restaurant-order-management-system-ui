import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { deleteOrder, getOrderDetails } from "../../services/order.services";
import socket from "../../services/socket.services";
import Button from "../../components/common/Button/Button";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";
import { useSelector } from "react-redux";

const OrderDetails = () => {
  const { id: orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permission, setPermission] = useState(false);
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const token = localStorage?.getItem("token") || auth?.user?.token || "";
  let decoded;
  if (token) {
    decoded = jwtDecode(token);
  }

  const handleDelete = () => {
    if (permission || decoded?.roleId === 2) {
      const ans = window.confirm("Are you sure, Delete this Item?");
      if (ans) {
        deleteOrder(orderId).then((res) => {
          if (res.success) {
            toast.success("Order Deleted Successfully");
            navigate(-1);
          }
        });
      }
    }
  };

  useEffect(() => {
    const checkEditPermission = () => {
      socket.emit("check_permission", orderId);
    };

    checkEditPermission();

    const intervalId = setInterval(checkEditPermission, 60000);

    socket.on("permission", (data) => {
      setPermission(data.allowed);
    });

    const fetchOrderDetails = async () => {
      try {
        const res = await getOrderDetails(orderId);
        console.log(res.data);
        const order = {
          id: res.data.id,
          table_no: res.data.table.table_no,
          total: res.data.total,
          status: res.data.status,
          start_time: res.data.start_time,
          updated_at: res.data.updated_at,
          deleted_at: res.data.deleted_at,
          order_items: res.data.order_items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            price: item.quantity * item.price,
            category_name: item.category_item.name,
            type: item.type?.type || "-",
          })),
        };
        // console.log(order)
        setOrder(order);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    socket.on(`fetchOrder-${orderId}`, async () => {
      console.log(`fetchOrder-${orderId}`);
      await fetchOrderDetails();
    });

    fetchOrderDetails();

    return () => {
      clearInterval(intervalId);
      socket.off("permission");
    };
  }, [orderId]);

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (error)
    return <p className="text-red-500 text-center mt-8">Error: {error}</p>;

  return (
    <div className="px-8 py-2 my-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Order Details</h2>

    {order ?
    <>
      <div className="mb-8 p-4 bg-gray-100 rounded-lg shadow-inner">
        <h3 className="text-xl font-semibold mb-4">Order Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <p>
            <strong>Order ID:</strong> {order.id}
          </p>
          <p>
            <strong>Table NO:</strong> {order.table_no}
          </p>
          <p>
            <strong>Total:</strong> ₹{order.total}
          </p>
          <p>
            <strong>Start Time:</strong>{" "}
            {new Date(order.start_time).toLocaleString()}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            {order.status === 0
              ? "Pending"
              : order.status === 1
              ? "Completed"
              : "Cancelled"}
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Order Items</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
            <thead className="bg-gray-200">
              <tr className="border-b">
                <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {order.order_items.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{item.category_name}</td>
                  <td className="px-6 py-4">{item?.type}</td>
                  <td className="px-6 py-4">{item.quantity}</td>
                  <td className="px-6 py-4">₹{item.price?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {permission === true ||
          (decoded?.roleId === 2 && (
            <div className="flex items-center gap-3 p-4">
              <Button
                type="button"
                value="Edit"
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                onClick={() => navigate(`/order/edit/${orderId}`)}
              />
              <Button
                type="button"
                value="Delete"
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                onClick={handleDelete}
              />
            </div>
          ))}
      </div>
      </>:<p>No Data Found</p>}
    </div>
  );
};

export default OrderDetails;
