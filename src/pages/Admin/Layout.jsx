// App.js
import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../../components/common/SideBar/SideBar";

const AdminLayout = () => {
  const routes = [
    { path: "/", name: "Home" },
    { path: "/admin/dashboard", name: "Dashboard" },
    { path: "/product/add", name: "Add Product" },
    { path: "/products", name: "Product Listing" },
    { path: "/orders", name: "Orders" },
    { path: "/table/add", name: "Add Table" },
    { path: "/tables", name: "Tables" },
    { path: "/type/add", name: "Add Type" },
    { path: "/types", name: "Types" },
    { path: "/category/add", name: "Add Category" },
    { path: "/categories", name: "Categories" },
  ];

  return (
    <div className="app-container flex h-screen">
      <div className="sidebar w-64 bg-gray-200 lg:block">
        <SideBar routes={routes} />
      </div>
      <div className="main-content flex-1 p-4 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
