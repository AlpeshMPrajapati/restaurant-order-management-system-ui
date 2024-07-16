import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/slices/AuthSlice";
import { jwtDecode } from "jwt-decode";
import { IoMdNotifications } from "react-icons/io";
import socket from "../../../services/socket.services";
import { addNotification } from "../../../redux/slices/NotificationSlice";

const Header = () => {
  const notification = useSelector((state) => state.notification);
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [isNotification, setIsNotification] = useState(false);
  const [toggle, setToggle] = useState(false);
  const navigate = useNavigate();
  const token = localStorage?.getItem("token") || auth?.user?.token || "";
  let decoded;
  if (token) {
    decoded = jwtDecode(token);
  }

  const handleLogout = () => {
    dispatch(logout()).then((res) => {
      console.log(res);
      if (res.payload) {
        toast.success("logout successfully");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        toast.error("something went wrong");
      }
    });
  };

  if (decoded?.id) {
    socket.on(`notification-${decoded.id}`, (notification) => {
      console.log(notification);
      setIsNotification(notification);
    });
  }

  useEffect(() => {
    if (isNotification) {
      dispatch(addNotification(isNotification));
    }
  }, [dispatch, isNotification]);

  const isAdmin =
    (auth.isLoggedIn && auth.user.userDetail?.role_id === 2) ||
    (token && decoded?.roleId === 2);

  return (
    <div className="flex justify-between items-center w-full p-4 shadow-md">
      <Link to="/">ABC</Link>

      <nav>
        <ul className="flex items-center gap-x-6 text-gray-600">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/menu">Menu</Link>
          </li>
          <li>
            <Link to="/cart">cart</Link>
          </li>
          {auth.isLoggedIn && !isAdmin && (
            <li>
              <Link to="/orders">Order History</Link>
            </li>
          )}
          {auth.isLoggedIn && (
            <li>
              <button className="relative" onClick={() => setToggle(!toggle)}>
                <p className="absolute -top-4 -right-2 w-6 h-6 rounded-full flex items-center justify-center bg-red-500 text-white">
                  <span>0</span>
                </p>
                <div>
                  <IoMdNotifications size={23} />
                </div>
              </button>
              <ul
                className={`dropdown-menu absolute bg-white px-2 py-2  ${
                  toggle ? "block" : "hidden"
                }`}
                aria-labelledby="navbarDropdownMenuLink"
              >
                {notification.map((notification, index) => (
                  <li key={index}>
                    <Link className="dropdown-item" to="#">
                      {notification.message}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>
      </nav>

      {/* Login-signup-dashboard-logout */}

      <div className="flex items-center gap-x-4 text-gray-600">
        {!auth.isLoggedIn && (
          <Link to="/login">
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Login
            </button>
          </Link>
        )}
        {!auth.isLoggedIn && (
          <Link to="/signup">
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Sign Up
            </button>
          </Link>
        )}
        {auth.isLoggedIn && (
          <Link to="/" onClick={handleLogout}>
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Log Out
            </button>
          </Link>
        )}
        {isAdmin && (
          <Link to="/admin/dashboard">
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Dashboard
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;
