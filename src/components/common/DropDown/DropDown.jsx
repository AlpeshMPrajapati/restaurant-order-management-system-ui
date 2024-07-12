import React, { memo } from "react";

const DropDown = (props) => {
  const { label, name, id, error, options, register, ...other } = props;
  console.log(options);
  return (
    <>
      <label
        htmlFor={name}
        className="block text-gray-700 text-sm font-bold mb-2"
      >
        {label}
      </label>
      <select
        id={id}
        name={name}
        {...register}
        {...other}
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
      >
        {options[0].id === "" ? (
          <option value="">
            {options[0]?.name}
          </option>
        ) : (
          <option value={options[0]?.id}>
            {options[0]?.name}
          </option>
        )}
        {options.map(
          (option, index) =>
            index > 0 && (
              <option key={index} value={option.id}>
                {option.name}
              </option>
            )
        )}
      </select>
      <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
        {error && "*" + error}
      </p>
    </>
  );
};

export default memo(DropDown);
