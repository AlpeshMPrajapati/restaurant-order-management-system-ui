import React, { useState } from "react";
import Pagination from "../Pagination/Pagination";
import { Link } from "react-router-dom";

const Table = ({ data, columns }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data?.slice(indexOfFirstItem, indexOfLastItem);

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-200 text-gray-600">
            {columns.map((column, index) => (
              <th key={index} className="px-4 py-2">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentItems.length > 0 ? (
            currentItems.map((row, index) => (
              <tr key={index} className="hover:bg-gray-100">
                {columns.map((column, columnIndex) => (
                  <td key={columnIndex} className="px-4 py-2 text-center">
                    <Link to={`/product/edit/${row.id}`}>
                      {row[column.field].toString()}
                    </Link>
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="pagination">
        {data?.length > 10 && (
          <Pagination
            totalPages={Math.ceil(data?.length / itemsPerPage)}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={onPageChange}
          />
        )}
      </div>
    </div>
  );
};

export default Table;
