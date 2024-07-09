import React, { memo } from "react";

const DropDown = (props) => {
  const { label, value, name, id, onChange, error, options, ...other } = props;
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-gray-700 text-sm font-bold mb-2"
      >
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        {...other}
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
      >
        <option value="">{options[0]}</option>
        {options.map(
          (option, index) =>
            index > 0 && (
              <option key={index} value={option}>
                {option}
              </option>
            )
        )}
      </select>
      <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
        {error && "*" + error}
      </p>
    </div>
  );
};

export default memo(DropDown);
