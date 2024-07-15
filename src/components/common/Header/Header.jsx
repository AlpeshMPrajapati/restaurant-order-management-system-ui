import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/slices/AuthSlice";
import { jwtDecode } from "jwt-decode";

const Header = () => {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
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

  const isAdmin =
    (auth.isLoggedIn && auth.user.userDetail?.role_id === 2) ||
    (token && decoded?.roleId === 2);

  return (
    <div className="flex justify-between items-center w-full p-4 shadow-md">
      <Link to="/">ABC</Link>

      <nav>
        <ul className="flex gap-x-6 text-gray-600">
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
