import { Slider } from "../../../shared/ui";
import classNames from "classnames/bind";
import cl from "./details-slider.module.scss";
import { useDetaislSlider } from "../model";

const BLOCK_NAME = "DetailSlider";
const cn = classNames.bind(cl);

const DetailsSlider = ({ images = [] }) => {
  const { currentImage, handleNextSlide, handlePrevSlide } = useDetaislSlider({
    images,
  });

  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <Slider onNext={handleNextSlide} onPrev={handlePrevSlide}>
        <img
          src={images[currentImage]}
          alt=""
          className={cn(`${BLOCK_NAME}__img`)}
        />
      </Slider>
    </div>
  );
};

export default DetailsSlider;
