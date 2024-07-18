import React, { useEffect, useState } from "react";
import Table from "../../../components/common/Table/Table";
import { useDispatch } from "react-redux";
import { deleteCategoryItem } from "../../../redux/slices/MenuSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getProducts } from "../../../services/product.services";

const ProductItems = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "name", label: "Name", link: false },
    { field: "category_name", label: "Category Name", link: false },
    { field: "price", label: "Price", link: false },
    { field: "is_available", label: "Status Available", link: false },
  ];

  const actions = [
    {
      type: "edit",
      label: "Edit",
      handler: (id) => navigate(`/product/edit/${id}`),
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        const res = window.confirm("Are you sure, Delete this Item? ");
        if (res) {
          dispatch(deleteCategoryItem(id)).then(async (res) => {
            if (res?.payload?.success) {
              toast.success("Item deleted successfully");
              await fetchData(searchTerm);
              navigate("/products");
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      },
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    const res = await getProducts(searchTerm);
    if (res.success) {
      setFilteredData(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    const searchHandler = setTimeout(() => {
      fetchData();
    }, 500);

    return () => {
      clearTimeout(searchHandler);
    };
  }, [searchTerm]);

  return (
    <div className="max-w-[900px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Items</h2>
      {filteredData.length > 0 ? (
        <>
          {console.log(filteredData)}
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
          <div>
            <Table
              columns={columns}
              data={filteredData}
              linkPrefix={"/product/edit"}
              actions={actions}
              loading={loading}
            />
          </div>
        </>
      ) : (
        <p className="text-center py-4 text-red-600  text-xl">No Data Found!</p>
      )}
    </div>
  );
};

export default ProductItems;
