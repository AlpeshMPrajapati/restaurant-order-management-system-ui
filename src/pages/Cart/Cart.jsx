import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { clearCart, remove, updateCart } from "../../redux/slices/CartSlice";
import { useNavigate } from "react-router-dom";
import CheckoutModal from "../../components/CheckoutModal/CheckoutModal";
import { fetchTables } from "../../redux/slices/TableSlice";
import { createOrder } from "../../redux/slices/OrderSlice";
import toast from "react-hot-toast";
import socket from "../../services/socket.services";
const Cart = () => {
  const dispatch = useDispatch();
  const typeRef = useRef(null);
  const cart = useSelector((state) => state.cart);
  const auth = useSelector((state) => state.auth);
  const table = useSelector((state) => state.table);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleIncrement = (itemId, currentQuantity) => {
    if (currentQuantity < 99) {
      dispatch(
        updateCart({
          itemId,
          quantity: currentQuantity + 1,
          type_id: typeRef?.current?.value || null,
        })
      );
    }
  };

  const handleDecrement = (itemId, currentQuantity) => {
    if (currentQuantity > 1) {
      dispatch(
        updateCart({
          itemId,
          quantity: currentQuantity - 1,
          type_id: typeRef?.current?.value || null,
        })
      );
    } else {
      dispatch(remove(itemId));
    }
  };

  const handleType = (itemId, currentQuantity, type_id) => {
    dispatch(
      updateCart({
        itemId,
        quantity: currentQuantity,
        type_id: type_id || null,
      })
    );
  };

  const handleRemove = (itemId) => {
    dispatch(remove(itemId));
  };

  const openModal = () => {
    if (auth.isLoggedIn) {
      setIsModalOpen(true);
    } else {
      navigate("/login");
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleOrder = (order) => {
    const newOrder = { ...order, userId: auth.user.userDetail.id };
    dispatch(createOrder(newOrder)).then((res) => {
      if (res.payload) {
        toast.success("Order Placed !");
        socket.emit("send_notification_to_restaurant", res.payload.id);
        dispatch(clearCart());
        navigate("/orders");
      }
    });
  };

  useEffect(() => {
    socket.on("fetchTables", () => {
      dispatch(fetchTables());
    });
    dispatch(fetchTables());
  }, [dispatch]);

  return (
    <div className="w-full max-w-4xl mx-auto my-10 bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-3xl font-bold mb-4">Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <div className="mb-6">
            {cart.map((item) => (
              <div
                key={item?.id}
                className="flex justify-between items-center mb-4 border-b pb-4"
              >
                <div className="w-1/4">
                  <img
                    className="w-full h-full object-cover rounded"
                    src={item?.url}
                    alt={item.name}
                  />
                </div>
                <div className="w-1/2 pl-4">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <p className="text-gray-600">
                    {item.description?.length > 150
                      ? item.description.slice(0, 150) + "..."
                      : item.description}
                  </p>
                  <p className="text-gray-900 font-bold">₹{item.price}</p>
                  <div className="text-gray-600 mb-2 flex items-center gap-2">
                    <span>Type:</span>
                    {item.types?.length > 0 ? (
                      <select
                        name="type"
                        id="type"
                        className="px-2 py-1 rounded-sm bg-gray-300"
                        ref={typeRef}
                        value={item?.type_id || ""}
                        onChange={(e) =>
                          handleType(item.id, item.quantity, e.target.value)
                        }
                      >
                        {item.types.map((type) => (
                          <option key={type.id} value={type.id}>
                            {type.type}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span>None</span>
                    )}
                  </div>
                  <div className="flex items-center mt-2">
                    <button
                      className="bg-gray-300 text-gray-800 font-bold py-1 px-3 rounded-l"
                      onClick={() => handleDecrement(item.id, item.quantity)}
                    >
                      -
                    </button>
                    <span className="bg-white text-gray-800 font-bold py-1 px-4 border-t border-b border-gray-300">
                      {item.quantity}
                    </span>
                    <button
                      className="bg-gray-300 text-gray-800 font-bold py-1 px-3 rounded-r"
                      onClick={() => handleIncrement(item.id, item.quantity)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="w-1/6 text-right">
                  <div className="text-xl font-semibold">
                    ₹{item.price * item.quantity}
                  </div>
                  <button
                    className="text-red-500 hover:text-red-700 mt-2"
                    onClick={() => handleRemove(item.id)}
                  >
                    <FaTrash size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-2xl font-bold mb-4">Total: ₹{getTotal()}</div>
          <button
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition duration-300 ease-in-out"
            onClick={openModal}
          >
            Checkout
          </button>
        </>
      )}
      <CheckoutModal
        isOpen={isModalOpen}
        closeModal={closeModal}
        cart={cart}
        total={getTotal()}
        tables={table.availableTables}
        handleOrder={handleOrder}
      />
    </div>
  );
};

export default Cart;
