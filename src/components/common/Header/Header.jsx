import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { logout, logoutUser } from "../../../redux/slices/AuthSlice";
import { jwtDecode } from "jwt-decode";
import { IoMdNotifications } from "react-icons/io";
import { TiShoppingCart } from "react-icons/ti";
import socket from "../../../services/socket.services";
import {
  clearNotificationOfUser,
  getNotificationsById,
  readNotificationOfUser,
} from "../../../redux/slices/NotificationSlice";
import { dateTimeFormat } from "../../../services/notification.services";

const Header = () => {
  const notificationRef = useRef(null);
  const notification = useSelector((state) => state.notification);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [toggle, setToggle] = useState(false);
  const navigate = useNavigate();
  const token = auth.user?.token;
  let decoded;
  if (token) {
    decoded = jwtDecode(token);
  }

  const handleLogout = () => {
    dispatch(logout()).then((res) => {
      if (res.payload) {
        toast.success("logout successfully");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        toast.error("something went wrong");
      }
    });
  };

  const handleClickOutside = (event) => {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setToggle(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    if (!token && auth.isLoggedIn) {
      dispatch(logout());
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
    //eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (decoded?.id) {
      dispatch(getNotificationsById(decoded.id));
      socket.emit("fetchNotifications", decoded.id);
      socket.on(`fetchNotificationOfUser-${decoded.id}`, () => {
        dispatch(getNotificationsById(decoded.id));
      });
    }
  }, [dispatch, decoded?.id]);

  const handleReadClick = () => {
    dispatch(readNotificationOfUser(decoded.id)).then((res) => {
      if (res.payload) {
        toast.success("All notifications marked as read");
      }
    });
  };

  const handleClearClick = () => {
    dispatch(clearNotificationOfUser(decoded.id)).then((res) => {
      if (res.payload) {
        toast.success("All notifications cleared");
      }
    });
  };

  const isAdmin =
    (auth.isLoggedIn && auth.user.userDetail?.role_id === 2) ||
    (token && decoded?.roleId === 2);

  return (
    <div className="flex justify-between items-center w-full p-4 shadow-md">
      <Link to="/">
        <div className=" flex items-center gap-2">
          <p className="w-[50px] h-[50px]">
            <img
              src={`${require("../../../assets/logo.png")}`}
              alt="logo"
              className="w-full object-cover overflow-hidden"
            />
          </p>
          <span className="text-[#331085] font-semibold">Delicious Diner</span>
        </div>
      </Link>

      <nav>
        <ul className="flex items-center gap-x-6 text-gray-600">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/menu">Menu</Link>
          </li>
          <li>
            <Link to="/cart">
              <div className="relative">
                {cart?.length > 0 && (
                  <p className="absolute -top-3 -right-2 w-5 h-5 rounded-full flex items-center justify-center bg-red-500 text-white">
                    <span className="text-xs">
                      {cart?.length > 9 ? `9+` : cart.length}
                    </span>
                  </p>
                )}
                <p>
                  <TiShoppingCart size={25} />
                </p>
              </div>
            </Link>
          </li>
          {auth.isLoggedIn && !isAdmin && (
            <li>
              <Link to="/orders">Order History</Link>
            </li>
          )}
          {auth.isLoggedIn && (
            <li>
              <button
                className="relative top-1"
                onClick={() => setToggle(!toggle)}
              >
                {notification.notifications.filter((nt) => !nt.read).length >
                  0 && (
                  <p className="absolute -top-3 -right-2 w-5 h-5 rounded-full flex items-center justify-center bg-red-500 text-white">
                    <span className="text-xs">
                      {notification.notifications.filter((nt) => !nt.read)
                        .length > 9
                        ? `9+`
                        : notification.notifications.filter((nt) => !nt.read)
                            .length}
                    </span>
                  </p>
                )}
                <div>
                  <IoMdNotifications size={23} />
                </div>
              </button>
              <ul
                className={`dropdown-menu absolute bg-white border rounded-md max-w-[300px] w-full h-[250px] overflow-y-scroll ${
                  toggle ? "block" : "hidden"
                }`}
                aria-labelledby="navbarDropdownMenuLink"
                ref={notificationRef}
              >
                {notification.notifications.length > 0 && (
                  <li className="relative mb-6">
                    <div className="flex items-center justify-center gap-2 absolute right-0 mr-2 text-xs top-1">
                      <button
                        className="text-gray-700 font-semibold"
                        onClick={handleReadClick}
                      >
                        mark as read
                      </button>
                      <button
                        className="text-red-500 font-semibold"
                        onClick={handleClearClick}
                      >
                        clear
                      </button>
                    </div>
                  </li>
                )}
                {notification.notifications.length > 0 ? (
                  notification.notifications.map((notification, index) => (
                    <li
                      key={notification.id}
                      className={`${
                        notification.read ? "opacity-70" : ""
                      } bg-gray-200 w-full px-3 py-2 mt-2`}
                    >
                      <Link className="dropdown-item" to="#">
                        <span className="text-sm">
                          {!notification.read ? (
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                              <span>{notification.message}</span>
                            </div>
                          ) : (
                            notification.message
                          )}
                        </span>
                        <div>
                          <span className="text-gray-500 text-[10px]">
                            {toggle && dateTimeFormat(notification.created_at)}
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))
                ) : (
                  <li className="flex w-full h-full items-center justify-center">
                    No Notification Found
                  </li>
                )}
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
