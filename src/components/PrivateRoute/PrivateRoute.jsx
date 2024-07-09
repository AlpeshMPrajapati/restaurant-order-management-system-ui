import React from "react";
import { Navigate, Outlet } from "react-router-dom";
const PrivateRoute = ({ children }) => {
  const isLoggedIn = true;

  if (isLoggedIn) {
    return <Outlet />;
  } else {
    return <Navigate to="/login" />;
  }
};

export default PrivateRoute;
