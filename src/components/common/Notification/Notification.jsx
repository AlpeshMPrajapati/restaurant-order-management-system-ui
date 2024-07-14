import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeNotification,addNotification } from "../../../redux/slices/NotificationSlice";
import socket from "../../../services/socket.services";

const Notification = () => {
  const notification = useSelector((state) => state.notification);
  const dispatch = useDispatch();
  const auth = useSelector((state)=>state.auth);

  useEffect(() => {
    socket.on(`notification-${auth.user.userDetail.role_id}`, (notification) => {
      console.log(notification)
      dispatch(addNotification(notification));
    });

  }, [dispatch]);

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
