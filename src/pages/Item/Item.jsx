import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { add, remove } from "../../redux/slices/CartSlice";
import toast from "react-hot-toast";
import { getCategoryItemById } from "../../services/product.services";
import socket from "../../services/socket.services";
const Item = () => {
  const { id } = useParams();
  const typeRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [item, setItem] = useState({});
  // const { menuItem: item } = useSelector((state) => state.menu);
  const cart = useSelector((state) => state.cart);
  const [quantity, setQuantity] = useState(1);

  const increment = () => {
    if (quantity < 99) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const addToCart = (item, quantity) => {
    dispatch(
      add({
        ...item,
        quantity,
        type_id: typeRef?.current?.value || null,
        types: item.types,
      })
    );
    toast.success("Item added");
  };

  const removeFromCart = (id) => {
    dispatch(remove(id));
    toast.error("Item removed");
  };

  useEffect(() => {
    const fetchData = async () => {
      getCategoryItemById(id).then((res) => {
        if (res.success) {
          if (res.data.is_available) {
            setItem(res.data);
          } else {
            navigate("/notfound");
          }
        }
      });
    };
    socket.on(`fetchProduct-${id}`, async () => {
      await fetchData();
    });
    fetchData();
  }, [id, navigate]);

  return (
    <div className="flex flex-col md:flex-row max-w-4xl mx-auto my-10 bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="md:w-1/2">
        <img
          className="w-full h-full object-cover"
          src={item?.url}
          alt={item?.name}
        />
      </div>
      <div className="p-6 md:w-1/2">
        <div className="font-bold text-4xl mb-4 text-gray-800">
          {item?.name}
        </div>
        <p className="text-gray-600 text-lg mb-6 italic border-l-4 border-blue-500 pl-4">
          {item?.description?.length > 440
            ? `${item.description.slice(0, 440)}...`
            : item?.description}
        </p>
        <p className="text-gray-900 text-2xl mb-4">₹{item?.price}</p>
        <p className="text-gray-600 mb-2">
          Category: <span className="font-semibold">{item?.category_name}</span>
        </p>
        <div className="text-gray-600 mb-2 flex items-center gap-2">
          <span>Type:</span>
          {item.types?.length > 0 ? (
            <select
              name="type"
              id="type"
              className="px-2 py-1 rounded-sm bg-gray-300"
              ref={typeRef}
            >
              {item?.types?.map((type) => (
                <option key={type?.id} value={type?.id}>
                  {type?.type}
                </option>
              ))}
            </select>
          ) : (
            <span>None</span>
          )}
        </div>
        <div className="flex items-center mb-6">
          <button
            className="bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-l"
            onClick={decrement}
          >
            -
          </button>
          <span className="bg-white text-gray-800 font-bold py-2 px-4 border-t border-b border-gray-300">
            {quantity}
          </span>
          <button
            className="bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-r"
            onClick={increment}
          >
            +
          </button>
        </div>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition duration-300 ease-in-out"
          onClick={() =>
            cart.some((cartItem) => cartItem.id === item?.id)
              ? removeFromCart(item.id)
              : addToCart(item, quantity)
          }
        >
          {cart.some((cartItem) => cartItem.id === item?.id)
            ? "Remove From Cart"
            : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default Item;
