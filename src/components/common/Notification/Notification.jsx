import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeNotification,
  addNotification,
} from "../../../redux/slices/NotificationSlice";
import socket from "../../../services/socket.services";
import { jwtDecode } from "jwt-decode";

const Notification = () => {
  const notification = useSelector((state) => state.notification);
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [isNotification, setIsNotification] = useState(false);
  const token = localStorage.getItem("token") || auth?.user?.token || "";
  let decoded;
  if (token) {
    decoded = jwtDecode(token);
  }

  if (decoded?.roleId) {
    socket.on(`notification-${decoded.roleId}`, (notification) => {
      console.log(notification);
      setIsNotification(notification);
    });
  }

  useEffect(() => {
    if (isNotification) {
      dispatch(addNotification(isNotification));
    }
  }, [dispatch, isNotification, decoded.roleId]);

  return (
    <div className="fixed bottom-0 right-0 m-4 space-y-4">
      {notification.map((notification, index) => (
        <div
          key={index}
          className="bg-blue-500 text-white p-4 rounded shadow-lg flex justify-between items-center"
        >
          <span>{notification.message}</span>
          <button
            onClick={() => dispatch(removeNotification(index))}
            className="ml-4 text-red-500 font-bold"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
};

export default Notification;
