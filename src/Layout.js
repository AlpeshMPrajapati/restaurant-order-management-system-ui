import React from "react";
import { Outlet } from "react-router-dom";
import Header from './components/common/Header/Header'
import Footer from "./components/common/Footer/Footer";

const Layout = () => {
  return (
    <div className="max-w-[1300px] mx-auto">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
