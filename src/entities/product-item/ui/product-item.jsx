import classNames from "classnames/bind";
import { Text } from "../../../shared/ui";
import { ProductSlider } from "../../product-slider";
import cl from "./product-item.module.scss";
import { memo } from "react";

const BLOCK_NAME = "ProductItem";
const cn = classNames.bind(cl);

const ProductItem = ({ product }) => {
  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <ProductSlider colors={product.colors} />
      <Text size="M">{product.name}</Text>
    </div>
  );
};

export default memo(ProductItem);
