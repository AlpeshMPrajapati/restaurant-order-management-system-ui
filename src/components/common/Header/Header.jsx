import React from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

const Header = () => {
  let isLoggedIn = false;
  let setIsLoggedIn = () => {
    isLoggedIn = !isLoggedIn;
  };

  return (
    <div className="flex justify-between items-center w-full p-4 bg-white shadow-md">
      <Link to="/">ABC</Link>

      <nav>
        <ul className="flex gap-x-6 text-gray-600">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to="/">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Login-signup-dashboard-logout */}

      <div className="flex items-center gap-x-4 text-gray-600">
        {!isLoggedIn && (
          <Link to="/login">
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Login
            </button>
          </Link>
        )}
        {!isLoggedIn && (
          <Link to="/signup">
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Sign Up
            </button>
          </Link>
        )}
        {isLoggedIn && (
          <Link
            to="/"
            onClick={() => {
              setIsLoggedIn(false);
              toast.success("Logged Out");
            }}
          >
            <button className="bg-gray-100 py-2 px-4 rounded-lg border border-gray-200 hover:bg-gray-200">
              Log Out
            </button>
          </Link>
        )}
        {isLoggedIn && (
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
