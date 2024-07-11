import React from "react";

const RadioButtons = (props) => {
  //eslint-disable-next-line
  const { label, value, name, id, type, onChange,selectedValue,register,radios, error, ...other } = props;
  console.log(value)
  return (
    <>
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
              {...register}
              className="form-radio text-blue-500"
            />
            <span className="ml-2">{radio.label}</span>
          </label>
        ))}
      </div>
      <p className="flex mt-1 h-[5px] text-[#f51f07] text-sm">
        {error && "*" + error}
      </p>
    </>
  );
};

export default RadioButtons;
