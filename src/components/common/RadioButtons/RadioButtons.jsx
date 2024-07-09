import React from "react";

const RadioButtons = (props) => {
  const { label, value, name, id, type, onChange,selectedValue,radios, error, ...other } = props;
  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <div className="flex items-center gap-6">
        {radios.map((radio) => (
          <label key={radio.value} className="inline-flex items-center">
            <input
              type="radio"
              name={name}
              value={radio.value}
              onChange={onChange}
              checked={
                selectedValue === radio.value
              }
              className="form-radio text-blue-500"
            />
            <span className="ml-2">{radio.label}</span>
          </label>
        ))}
      </div>
      <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
        {error && "*" + error}
      </p>
    </div>
  );
};

export default RadioButtons;
