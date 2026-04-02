import React from "react";
import cl from "./button.module.scss";
import classNames from "classnames/bind";

const BLOCK_NAME = "Button";
const cn = classNames.bind(cl);

const Button = ({
  type = "base",
  children,
  onClick,
  disabled,
  active,
  className,
}) => {
  return (
    <button
      className={cn(`${BLOCK_NAME}`, `${BLOCK_NAME}__${type}`, className, {
        [`${BLOCK_NAME}__active`]: active,
      })}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
