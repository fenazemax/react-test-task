import classNames from "classnames/bind";
import { AppButton } from "..";
import cl from "./slider.module.scss";

const BLOCK_NAME = "Slider";
const cn = classNames.bind(cl);

const Slider = ({ children, onPrev, onNext }) => {
  return (
    <div className={cn(`${BLOCK_NAME}`)}>
      <AppButton onClick={onPrev} type="">
        &#8592;
      </AppButton>
      {children}
      <AppButton onClick={onNext} type="">
        &#8594;
      </AppButton>
    </div>
  );
};

export default Slider;
