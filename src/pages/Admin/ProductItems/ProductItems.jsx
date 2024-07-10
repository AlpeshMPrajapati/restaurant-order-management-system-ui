import React, { useEffect, useState } from "react";
import Table from "../../../components/common/Table/Table";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategoryItems } from "../../../redux/slices/MenuSlice";
import { useNavigate } from "react-router-dom";

const ProductItems = () => {
  const navigate = useNavigate();

  const columns = [
    { field: "id", label: "ID",link: false },
    { field: "name", label: "Name",link: false },
    { field: "category_name", label: "Category Name",link: false },
    { field: "price", label: "Price",link: false },
    { field: "is_available", label: "Status Available",link: false },
  ];

  const actions = [
    {
      type: "edit",
      label: "Edit",
      handler: (id) => navigate(`/product/edit/${id}`),
    },
  ];

  const dispatch = useDispatch();
  const menu = useSelector((state) => state.menu);
  const [data, setData] = useState([]);

  useEffect(() => {
    dispatch(getAllCategoryItems());
  }, [dispatch]);

  useEffect(() => {
    setData(menu.categoryItems);
  }, [menu.categoryItems]);
  

  return (
    <div className="max-w-[800px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Items</h2>
      <div className="w-full search flex items-center gap-2 py-2">
        <div>
          <input
            type="text"
            name=""
            id=""
            className="border py-1 px-2 rounded-sm"
            placeholder="search"
          />
        </div>
        <div className="btn">
          <button className="bg-gray-700 text-white px-4 py-1 rounded-sm">
            search
          </button>
        </div>
      </div>
      <div>
        <Table columns={columns} data={data} linkPrefix={"/product/edit"} actions={actions}/>
      </div>
    </div>
  );
};

export default ProductItems;
