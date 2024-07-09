import React from "react";

const CheckBoxes = (props) => {
  const { label, name, onChange, data, error, selectedValues, ...other } =
    props;
  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <div className="flex items-center gap-10">
        {data.map((checkbox, index) => (
          <div key={index} className="flex items-center">
            <input
              type="checkbox"
              id={checkbox}
              name={name}
              value={checkbox}
              checked={selectedValues.includes(checkbox)}
              onChange={onChange}
              {...other}
              className="form-checkbox text-blue-500"
            />
            <label htmlFor={checkbox} className="ml-2">
              {checkbox}
            </label>
          </div>
        ))}
      </div>
      <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
        {error && "*" + error}
      </p>
    </div>
  );
};

export default CheckBoxes;
