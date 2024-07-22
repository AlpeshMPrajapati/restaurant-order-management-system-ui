import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import MenuItem from "../../components/MenuItem/MenuItem";
import { add, remove } from "../../redux/slices/CartSlice";
import { getCategories } from "../../services/product.services";
import toast from "react-hot-toast";
import socket from "../../services/socket.services";

const Menu = () => {
  const [categories, setCategories] = useState([]);
  const cart = useSelector((state) => state.cart);
  const [items, setItems] = useState([]);
  const [data, setData] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");

  const dispatch = useDispatch();
  const addToCart = (item) => {
    const newItem = {
      ...item,
      type_id: item?.type_id || item?.types?.[0]?.id || null,
    };
    newItem.url = item.assets[0].url;
    delete newItem.assets;

    dispatch(add({ ...newItem, quantity: 1 }));
    toast.success("Item added to cart");
  };
  const removeFromCart = (id) => {
    dispatch(remove(id));
    toast.error("Item removed from cart");
  };

  function filterCategoryItems(categoryName) {
    if (categoryName === "All") {
      const newArr = items?.flatMap((category) => category.category_items);

      setData(newArr);
    } else {
      const newArr = items?.find(
        (category) => category.name === categoryName
      )?.category_items;

      setData(newArr);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      getCategories().then((res) => {
        const categories = res.data.map((item) => item.name);
        setCategories(categories);
        const data = res.data.map((item) => ({
          ...item,
          category_items: item.category_items
            .filter((citem) => citem.is_available)
            .map((citem) => ({
              ...citem,
              types: citem.types.map((type) => ({
                id: type.id,
                type: type.type,
              })),
            })),
        }));

        setItems(data);
      });
    };

    socket.on("fetchAllProducts", async () => {
      await fetchData();
    });

    fetchData();
  }, []);

  useEffect(() => {
    if (items.length) {
      filterCategoryItems(filterCategory);
    }
    //eslint-disable-next-line
  }, [filterCategory, items]);

  return (
    <div>
      <div className="flex flex-col mt-4 flex-wrap justify-center">
        <div className="flex items-center justify-center">
          <button
            className={`${
              filterCategory === "All"
                ? "bg-orange-500 hover:bg-orange-700 text-white"
                : "bg-gray-100 hover:bg-gray-200 text-gray-800"
            } font-bold py-2 px-6 rounded inline-flex items-center shadow-md`}
            onClick={() => setFilterCategory("All")}
          >
            All
          </button>
          {categories.length > 0 &&
            categories?.map((item, index) => (
              <button
                key={index}
                className={`${
                  filterCategory === item
                    ? "bg-orange-500 hover:bg-orange-700 text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                } font-bold py-2 px-6 rounded inline-flex items-center shadow-md`}
                onClick={() => setFilterCategory(item)}
              >
                {item}
              </button>
            ))}
        </div>
        <div className="py-20" id="popular-dishes">
          <div className="popular-dishes flex flex-col items-center md:flex-row md:items-start justify-around sm:justify-center lg:justify-start flex-wrap pt-6 px-3 gap-3 bg-white">
            {data.length > 0 ? (
              data.map((item) => (
                <MenuItem
                  key={item?.id}
                  img={item?.assets[0]?.url}
                  name={item?.name}
                  id={item?.id}
                  price={item?.price}
                  addToCart={() => addToCart(item)}
                  removeFromCart={() => removeFromCart(item.id)}
                  cart={cart}
                  className="w-full px-4 py-6 shadow-lg text-lg"
                />
              ))
            ) : (
              <p>NO Item Found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
