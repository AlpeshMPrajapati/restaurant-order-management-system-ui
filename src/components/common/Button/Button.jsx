import React, { memo } from "react";

const Button = (props) => {
  const { value, type,className,...other } = props;

  return (
      <input
        type={type}
        value={value}
        className={`w-full py-2 px-4 rounded-lg hover:cursor-pointer ${
          className ? className : ""
        } `}
        {...other}
      />
  );
};

export default memo(Button);
