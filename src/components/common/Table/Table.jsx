import React, { useState } from "react";
import Pagination from "../Pagination/Pagination";
import { Link } from "react-router-dom";

const Table = ({ data, columns, linkPrefix, actions }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data?.slice(indexOfFirstItem, indexOfLastItem);

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };


  return (
    <div className="overflow-x-auto">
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
