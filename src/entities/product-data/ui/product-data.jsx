import classNames from "classnames/bind";
import { AppButton, Text } from "../../../shared/ui";
import { DetailsSlider } from "../../details-slider";
import { useProductData } from "../model";
import ProductParamsList from "./components/product-params-list";
import cl from "./product-data.module.scss";

const BLOCK_NAME = "ProductData";
const cn = classNames.bind(cl);

const ProductData = ({
  categoryName,
  onAddToCart,
  product,
  colors,
  sizes,
  onSelectColor,
  onSelectSize,
  selectedColor,
  isProductInCart,
  selectedSize,
}) => {
  const { images, id, isSizeDisabled } = useProductData({
    selectedColor,
    product,
    selectedSize,
  });

  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <div className={cn(`${BLOCK_NAME}__content`)}>
        <div className={cn(`${BLOCK_NAME}__description`)}>
          <Text>{product?.name}</Text>
          <DetailsSlider images={images} />
          <Text>Категория: {categoryName}</Text>
          <Text>Стоимость: {selectedColor?.price}</Text>
        </div>
        <ProductParamsList
          currentColor={selectedColor}
          currentSize={selectedSize}
          colors={colors}
          sizes={sizes}
          isDisabled={isSizeDisabled}
          onSelectColor={onSelectColor}
          onSelectSize={onSelectSize}
          divClassname={cn(`${BLOCK_NAME}__lists-container`)}
        />
      </div>

      <AppButton
        onClick={() =>
          onAddToCart({
            product,
            size: selectedSize,
            color: selectedColor,
            id,
          })
        }
        disabled={selectedSize === null || isProductInCart}
      >
        {isProductInCart ? "Товар уже в корзине" : "Добавить в корзину"}
      </AppButton>
    </div>
  );
};

export default ProductData;
