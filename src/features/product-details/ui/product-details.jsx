import classNames from "classnames/bind";
import { ProductData } from "../../../entities/product-data";
import { Text, Loader } from "../../../shared/ui";
import { useProductDetails } from "../model";

import cl from "./product-details.module.scss";

const BLOCK_NAME = "ProductDetails";
const cn = classNames.bind(cl);

const ProductDetails = () => {
  const {
    product,
    error,
    isLoading,
    isError,
    colors,
    category,
    selectedColor,
    selectedSize,
    sizes,
    isProductInCart,
    handleAddToCart,
    handleSelectColor,
    handleSelectSize,
  } = useProductDetails();

  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      {isLoading && <Loader />}
      {!isLoading && (
        <ProductData
          product={product}
          categoryName={category?.name}
          onAddToCart={handleAddToCart}
          onSelectColor={handleSelectColor}
          colors={colors}
          onSelectSize={handleSelectSize}
          selectedColor={selectedColor}
          selectedSize={selectedSize}
          sizes={sizes}
          isProductInCart={isProductInCart}
        />
      )}
      {isError && <Text>Ошибка: {error.message}</Text>}
    </div>
  );
};

export default ProductDetails;
