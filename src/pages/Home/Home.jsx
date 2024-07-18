import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../../redux/slices/CartSlice";
import MenuItem from "../../components/MenuItem/MenuItem";
import { getTop4Items } from "../../services/home.services";
import { Link } from "react-router-dom";

const Home = () => {
  const cart = useSelector((state) => state.cart);
  const [items, setItems] = useState([]);
  const menu = useSelector((state) => state.menu);
  const cartItem = useMemo(() => cart, [cart]);
  const dispatch = useDispatch();
  const addToCart = useCallback(
    (item) => {
      dispatch(add({ ...item, quantity: 1 }));
    },
    [dispatch]
  );

  const removeFromCart = useCallback(
    (id) => {
      dispatch(remove(id));
    },
    [dispatch]
  );

  useEffect(() => {
    getTop4Items().then((res) => {
      if (res.success) {
        setItems(res.data);
      }
    });
  }, []);

  return (
    <div className="">
      {/* hero section */}
      <div
        className="hero h-screen bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),url(${require("../../assets/hero-bg2.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-text text-left pl-12  pt-12 md:pt-24 lg:pt-36 xl:pt-48">
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 text-white text-left w-[60%] ">
            We Belive Good <span className="text-green-600">Food</span> Offer
            Good <span className="text-orange-600">Smile</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl mb-8 text-white text-left">
            Find your dream home with us
          </p>
          <Link to={"/cart"} className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded text-left">
            Book a Table
          </Link>
        </div>
      </div>

      {/* about section */}
      <div className="py-12" id="about-us">
        <h1
          className="text-2xl md:text-3xl lg:text-4xl
          xl:text-5xl font-bold mb-4 text-center"
        >
          About Us
        </h1>
        <div className="about flex flex-col md:flex-row items-start justify-between pt-6">
          <div className="about-img w-full md:w-1/2 px-3">
            <img
              src={require("../../assets/hero-bg.jpg")}
              alt="about-img"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="about-content w-full md:w-1/2 px-3">
            <h2
              className="text-xl md:text-2xl lg:text-3xl
          xl:text-4xl font-bold mb-4 text-left text-[#231e41]"
            >
              We are doing more than you expect{" "}
            </h2>
            <p
              className="text-lg md:text-base lg:text-lg xl:text-xl
          mb-8 text-left text-[#6f6f87]"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
              voluptatem, quas, quidem, voluptate, quibusdam, quia quibusdam,
              quia Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Quisquam voluptatem, quas, quidem, voluptate, quibusdam, quia
              quibusdam, quiaLorem ipsum dolor sit amet consectetur adipisicing
              elit. Quisquam voluptatem, quas, quidem, voluptate, quibusdam,
              quia quibusdam, quiaLorem ipsum dolor sit amet consectetur
              adipisicing elit. Quisquam voluptatem, quas, quidem, voluptate,
              quibusdam, quia quibusdam, quia
            </p>
          </div>
        </div>
      </div>

      {/* Popular dishes section */}
      <div className="py-12" id="popular-dishes">
        <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 text-center">
          Top 4 Popular Dishes
        </h1>
        <div className="popular-dishes flex flex-col items-center md:flex-row md:items-start justify-around sm:justify-center lg:justify-start flex-wrap pt-6 px-3 gap-3">
          {items?.length > 0 ? (
            items
              .slice(0, 4)
              .map((item) => (
                <MenuItem
                  key={item?.id}
                  img={item?.url}
                  name={item?.name}
                  likeCount={item?.likeCount}
                  price={item?.price}
                  id={item?.id}
                  addToCart={() => addToCart(item)}
                  removeFromCart={() => removeFromCart(item.id)}
                  cart={cartItem}
                />
              ))
          ) : (
            <p>NO Item Found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
