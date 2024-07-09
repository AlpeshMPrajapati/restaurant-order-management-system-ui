import React from "react";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import { BsFillCartPlusFill, BsFillCartXFill } from "react-icons/bs";

const MenuItem = (props) => {
  const {img,name,likeCount,id,addToCart,removeFromCart,cart} = props;
  return (
    <>
      <div className="popular-dishes-img w-full md:w-[400px] lg:w-[300px] p-4 border rounded-md shadow-[4px_20px_12px_1px_#cbd5e0]">
        <img
          src={img}
          alt="popular-dishes-img"
          className="w-full h-full object-cover border"
        />
        <div className="details pt-1 flex justify-between">
          <h4>{name}</h4>
          <div className="flex flex-col items-end">
            <p className="pr-2">
              <FcLike size={20} />
            </p>
            <p className="text-center pr-2">{likeCount}</p>
          </div>
        </div>
        <div className="addtoCart hover:cursor-pointer">
          {cart.some((item) => item.id ===id) ? (
            <BsFillCartXFill
              size={30}
              color="#b5120d"
              onClick={removeFromCart}
            />
          ) : (
            <BsFillCartPlusFill size={30} color="green" onClick={addToCart} />
          )}
        </div>
      </div>
    </>
  );
};

export default MenuItem;
