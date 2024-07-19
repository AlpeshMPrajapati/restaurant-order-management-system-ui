import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import { useDispatch, useSelector } from "react-redux";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
import Menu from "./pages/Menu/Menu";
import Item from "./pages/Item/Item";
import Cart from "./pages/Cart/Cart";
import AddProduct from "./pages/Admin/ProductForm/ProductForm";
import ProductItems from "./pages/Admin/ProductItems/ProductItems";
import AdminLayout from "./pages/Admin/Layout";
import Dashboard from "./pages/Admin/Dashboard/Dashboard";
import Orders from "./pages/Admin/Orders/Orders";
import TableForm from "./pages/Admin/Tables/TableForm/TableForm";
import OrderEdit from "./pages/Admin/OrderForm/OrderForm";
import TableList from "./pages/Admin/Tables/Table/TableList";
import UserOrders from "./pages/UserOrders/UserOrders";
import OrderDetails from "./pages/OrderDetails/OrderDetails";
import socket from "./services/socket.services";
import NotFound from "./components/common/NotFound/NotFound";
import { jwtDecode } from "jwt-decode";
import Types from "./pages/Admin/Types/Types/Types";
import TypeForm from "./pages/Admin/Types/TypeForm/TypeForm";
import Categories from "./pages/Admin/Categories/Categories/Categories";
import CategoryForm from "./pages/Admin/Categories/CategoryForm/CategoryForm";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";

function App() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [isAdmin, setIsAdmin] = useState(false);
  const token = auth.user?.token;
  let decoded;
  if (token) {
    decoded = jwtDecode(token);
  }

  useEffect(() => {
    socket.connect();
    socket.on("message", (msg) => {
      console.log(msg);
    });

    return () => {
      socket.off("message");
      // socket.disconnect();
    };
    // eslint-disable-next-line
  }, [dispatch, token]);

  useEffect(() => {
    if (token && decoded.id) {
      setIsAdmin(decoded.roleId === 2);
    }
  }, [token, decoded?.id]);

  return (
    <div className="">
      <Router>
        <Routes>
          {isAdmin && (
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/products" element={<ProductItems />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/product/add" element={<AddProduct />} />
              <Route path="/table/add" element={<TableForm />} />
              <Route path="/table/edit/:id" element={<TableForm />} />
              <Route path="/tables" element={<TableList />} />
              <Route path="/types" element={<Types />} />
              <Route path="/type/add" element={<TypeForm />} />
              <Route path="/type/edit/:id" element={<TypeForm />} />
              <Route path="/product/edit/:id" element={<AddProduct />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/category/add" element={<CategoryForm />} />
              <Route path="/category/edit/:id" element={<CategoryForm />} />
            </Route>
          )}
          <Route path="/" element={<Layout />}>
            <Route path="" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/:id" element={<Item />} />
            <Route path="/cart" element={<Cart />} />

            {!auth.isLoggedIn && (
              <>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:id" element={<ResetPassword />} />
              </>
            )}
            <Route element={<PrivateRoute />}>
              <Route path="/home" element={<h1>Profile</h1>} />
              <Route path="/login" element={<Navigate to="/" />} />
              <Route path="/signup" element={<Navigate to="/" />} />
              <Route path="/orders" element={<UserOrders />} />
              <Route path="/order/edit/:id" element={<OrderEdit />} />
              <Route path="/order/view/:id" element={<OrderDetails />} />
            </Route>
          </Route>
          <Route path="/notfound" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
