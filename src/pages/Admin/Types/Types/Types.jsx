import React, { useEffect, useState } from "react";
import Table from "../../../../components/common/Table/Table";
import { deleteTable, fetchTables } from "../../../../redux/slices/TableSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { deleteType, getAllTypes } from "../../../../redux/slices/TypeSlice";

const Types = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const type = useSelector((state) => state.type);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "type", label: "Type Name", link: false },
  ];

  const actions = [
    {
      type: "edit",
      label: "Edit",
      handler: (id) => navigate(`/type/edit/${id}`),
    },
    {
      type: "delete",
      label: "Delete",
      handler: (id) => {
        toast((t) => (
          <div className="flex flex-col gap-3">
            <span>Are you sure, want to delete item?</span>
            <div className="flex items-center gap-3">
              <button
                onClick={async () => {
                  dispatch(deleteType(id)).then((res) => {
                    if (res?.payload?.success) {
                      toast.success("Item deleted successfully");
                      dispatch(getAllTypes());
                      navigate("/types");
                    } else {
                      toast.error("Something went wrong");
                    }
                  });
                  toast.dismiss();
                }}
                className="text-white bg-green-600 px-3 py-1 rounded-sm"
              >
                Yes
              </button>
              <button
                onClick={() => {
                  toast.dismiss();
                }}
                className="text-white bg-red-600 px-3 py-1 rounded-sm"
              >
                No
              </button>
            </div>
          </div>
        ),{position:"top-center"});
      },
    },
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      const filtered = data.filter(
        (item) =>
          item.id == searchTerm ||
          item.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(data);
    }
  };

  useEffect(() => {
    dispatch(getAllTypes());
  }, [dispatch]);

  useEffect(() => {
    const data = type.types;
    setData(data);
    setFilteredData(data);
  }, [type.types]);

  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  return (
    <div className="max-w-[900px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Types </h2>
      <>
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
        {filteredData.length > 0 ? (
          <Table
            columns={columns}
            data={filteredData}
            linkPrefix="/types/edit"
            actions={actions}
          />
        ) : (
          <p className="text-center py-4 text-red-600  text-xl">
            No Data Found!
          </p>
        )}
      </>
    </div>
  );
};

export default Types;
