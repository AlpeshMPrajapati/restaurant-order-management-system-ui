import React, { memo } from "react";

const Input = (props) => {
  const { label, name, id, type, className, error,register, ...other } =
    props;
  return (
    <>
      <label
        htmlFor={name}
        className="block text-gray-700 text-sm font-bold mb-2"
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        {...register}
        className={`shadow appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
          className ? className : ""
        }`}
        {...other}
      />
      <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
        {error && "*" + error}
      </p>
    </>
  );
};

export default memo(Input);
