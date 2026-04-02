import classNames from "classnames/bind";
import { Slider, Text } from "../../../shared/ui";
import { useProductSlider } from "../model";
import cl from "./product-slider.module.scss";

const BLOCK_NAME = "ProductSlider";
const cn = classNames.bind(cl);

const ProductSlider = ({ colors }) => {
  const { handleNext, handlePrev, index } = useProductSlider(colors);

  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <Slider onNext={handleNext} onPrev={handlePrev}>
        <img
          src={colors[index].images[0]}
          alt={colors[index].description}
          className={cn(`${BLOCK_NAME}__img`)}
        />
      </Slider>
      <Text size="M">Цена: {colors[index].price}</Text>
    </div>
  );
};

export default ProductSlider;
