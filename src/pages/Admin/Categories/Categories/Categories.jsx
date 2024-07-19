import React, { useEffect, useState } from "react";
import Table from "../../../../components/common/Table/Table";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  deleteCategory,
  getAllCategories,
} from "../../../../redux/slices/MenuSlice";

const Categories = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const menu = useSelector((state) => state.menu);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDelete, setIsDelete] = useState(false);

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "name", label: "Category Name", link: false },
  ];

  const actions = [
    {
      type: "edit",
      label: "Edit",
      handler: (id) => navigate(`/category/edit/${id}`),
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        toast(
          (t) => (
            <div className="flex flex-col gap-3">
              <span>Are you sure, want to delete item?</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsDelete(true)}
                  className="text-white bg-green-600 px-3 py-1 rounded-sm"
                >
                  Yes
                </button>
                <button
                  onClick={() => {
                    setIsDelete(false);
                    toast.dismiss();
                  }}
                  className="text-white bg-red-600 px-3 py-1 rounded-sm"
                >
                  No
                </button>
              </div>
            </div>
          ),
          { duration: 10000 }
        );

        if (isDelete) {
          dispatch(deleteCategory(id)).then((res) => {
            if (res?.payload?.success) {
              toast.success("Category deleted successfully");
              dispatch(getAllCategories());
              navigate("/categories");
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      },
    },
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      const filtered = data.filter(
        (item) =>
          item.id == searchTerm ||
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(data);
    }
  };

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  useEffect(() => {
    const data = menu.menuItems;
    setData(data);
    setFilteredData(data);
  }, [menu.menuItems]);

  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  return (
    <div className="max-w-[900px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Categories </h2>
      <div className="search">
        <div className="w-full search flex items-center gap-2 py-2 ml-1">
          <input
            type="text"
            name="search"
            id="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border py-1 px-2 rounded-sm"
            placeholder="search"
          />
        </div>
      </div>
      <Table
        columns={columns}
        data={filteredData}
        linkPrefix="/types/edit"
        actions={actions}
        prefix={"/categories/category"}
      />
    </div>
  );
};

export default Categories;
