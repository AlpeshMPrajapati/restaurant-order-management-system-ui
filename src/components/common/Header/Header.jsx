import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../../../redux/slices/AuthSlice";

const Header = () => {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout()).then((res) => {
      console.log(res);
      if (res.payload) {
        toast.success("logout successfully");
        navigate("/login");
      } else {
        toast.error("something went wrong");
      }
    });
  };

  useEffect(() => {
    console.log("header");
  }, [auth.isLoggedIn, logout, login]);

  const isAdmin = auth.isLoggedIn && auth.user.userDetail.role_id === 2;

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
          <li>
            <Link to="/">Contact</Link>
          </li>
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
          <Link to="/dashboard">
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
