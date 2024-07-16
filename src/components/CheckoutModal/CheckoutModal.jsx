import React, { useState, useEffect } from "react";

const CheckoutModal = ({
  isOpen,
  closeModal,
  cart,
  total,
  tables,
  handleOrder,
}) => {
  const [selectedTable, setSelectedTable] = useState("");

  useEffect(() => {
    if (tables.length > 0) {
      setSelectedTable(tables[0].id);
    }
  }, [tables]);

  const handleSubmit = () => {
    const orderItems = cart.map((item) => ({
      item_id: item.id,
      type_id: Number(item.type_id),
      quantity: item.quantity,
      price: item.price,
    }));
    console.log(orderItems)
    const order = {
      tableId: Number(selectedTable),
      total: total,
      start_time: new Date(), // This will be sent to the backend
      orderItems,
    };
    console.log(order);
    handleOrder(order);
    closeModal();
  };

  if (!isOpen) {
    return null;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  console.log(tables);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
        <h3 className="text-lg font-medium text-gray-900">
          Complete Your Order
        </h3>
        {tables.length > 0 ? (
          <>
            <div className="mt-2">
              <label
                htmlFor="table"
                className="block text-sm font-medium text-gray-700"
              >
                Select Table
              </label>
              <select
                id="table"
                name="table"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
              >
                {tables.map((table) => (
                  <option key={table.id} value={table.id}>
                    Table {table.table_no} - Capacity {table.capacity}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-500">Total Items: {totalItems}</p>
              <p className="text-sm text-gray-500">Total Price: ₹{total}</p>
            </div>

            <div className="mt-4 flex justify-end space-x-2">
              <button
                type="button"
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md shadow-sm hover:bg-blue-600"
                onClick={handleSubmit}
              >
                Place Order
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-red-500 mt-4">No Table Available</p>
            <button
              type="button"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
              onClick={closeModal}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
