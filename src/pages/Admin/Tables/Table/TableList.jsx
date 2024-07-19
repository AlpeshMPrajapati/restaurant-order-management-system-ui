import React, { useEffect, useState } from "react";
import Table from "../../../../components/common/Table/Table";
import { deleteTable, fetchTables } from "../../../../redux/slices/TableSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

const TableList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const table = useSelector((state) => state.table);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const columns = [
    { field: "id", label: "ID", link: false },
    { field: "table_no", label: "Table No", link: false },
    { field: "capacity", label: "Capacity", link: false },
    { field: "is_available", label: "Available", link: false },
  ];

  const actions = [
    {
      type: "edit",
      label: "Edit",
      handler: (id) => navigate(`/table/edit/${id}`),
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
                  onClick={async () => {
                    dispatch(deleteTable(id)).then((res) => {
                      if (res?.payload?.success) {
                        toast.success("Item deleted successfully");
                        dispatch(fetchTables());
                        navigate("/tables");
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
          ),
          { position: "top-center" }
        );
      },
    },
  ];

  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  useEffect(() => {
    setData(table.tables);
    setFilteredData(table.tables);
  }, [table.tables]);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      const filtered = data.filter(
        (item) =>
          item.id == searchTerm ||
          item.table_no == searchTerm ||
          item.capacity == searchTerm ||
          item.is_available.toString().includes(searchTerm)
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(data);
    }
  };

  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  return (
    <div className="max-w-[900px] mx-auto my-5">
      <h2 className="text-2xl font-bold text-center p-3">Tables</h2>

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
            linkPrefix="/table/edit"
            actions={actions}
            prefix={"/tables/table"}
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

export default TableList;
