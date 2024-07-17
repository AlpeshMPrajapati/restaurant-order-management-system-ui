import React, { useEffect, useState } from "react";
import Pagination from "../Pagination/Pagination";
import { Link } from "react-router-dom";
import { axiosGET } from "../../../services/axios.services";

const Table = ({ data, columns, linkPrefix, actions, prefix }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterData,setFilterData] = useState(data);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filterData?.slice(indexOfFirstItem, indexOfLastItem);

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const fetchData = async () => {
    const res = await axiosGET(`${prefix}?search=${searchTerm}`);
    
    setFilterData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, [searchTerm]);

  return (
    <div className="overflow-x-auto">
      <div className="search">
      <div className="w-full search flex items-center gap-2 py-2 ml-1">
          <input
            type="text"
            name="search"
            id="search"
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
            className="border py-1 px-2 rounded-sm"
            placeholder="search"
          />
        </div>
      </div>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
            {actions?.length > 0 && (
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {currentItems.length > 0 ? (
            currentItems.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-2 whitespace-nowrap text-sm text-gray-500"
                  >
                    {column?.link ? (
                      <Link to={`${linkPrefix}/${row.id}`}>
                        {row[column.field]?.toString()}
                      </Link>
                    ) : (
                      row[column.field]?.toString()
                    )}
                  </td>
                ))}
                {actions?.length > 0 && (
                  <td className="px-6 py-2 whitespace-nowrap flex gap-2 text-sm text-gray-500">
                    {actions.map((action, actionIndex) => (
                      <button
                        key={actionIndex}
                        onClick={() => action.handler(row.id)}
                        className={`text-white  ${
                          action.type === "edit"
                            ? "bg-blue-500 hover:bg-blue-600"
                            : action.type === "delete"
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-gray-500 hover:bg-gray-600"
                        } px-4 py-2 rounded`}
                      >
                        {action.label}
                      </button>
                    ))}
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length + (actions?.length > 0 ? 1 : 0)}
                className="text-center py-4"
              >
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {data?.length > itemsPerPage && (
        <Pagination
          totalPages={Math.ceil(data.length / itemsPerPage)}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

export default Table;
