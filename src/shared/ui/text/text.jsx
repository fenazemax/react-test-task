import classNames from "classnames/bind";
import cl from "./text.module.scss";

const BLOCK_NAME = "Text";
const cn = classNames.bind(cl);

const Text = ({ children, isError = "", size = "M" }) => {
  return (
    <span
      className={cn(
        `${BLOCK_NAME}`,
        `${BLOCK_NAME}__color-base`,
        `${BLOCK_NAME}__size-${size}`,
        {
          [`${BLOCK_NAME}__color-error`]: isError,
        },
      )}
    >
      {children}
    </span>
  );
};

export default Text;
