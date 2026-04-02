import { useEffect, useState } from "react";
import { useProductParams } from "./useProductParams";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../app/providers/store/slices/cart-slice/cart-slice";

export const useProductDetails = () => {
  const { product, error, isError, isLoading, category, sizes, colors } =
    useProductParams();

  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => state.cart.products);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const isProductInCart =
    product && selectedColor && selectedSize
      ? cartProducts.find(
          (item) =>
            item.product.id === product.id &&
            item.color?.id === selectedColor.id &&
            item.size?.id === selectedSize.id,
        )
      : false;

  const handleSelectColor = (color, e) => {
    e.stopPropagation();
    setSelectedColor(color);
    setSelectedSize(null);
  };

  const handleSelectSize = (size, e) => {
    e.stopPropagation();
    setSelectedSize(size);
  };

  const handleAddToCart = ({ product, size, color, id }) => {
    if (!size || !color) return;
    const result = {
      product,
      size,
      color,
      id,
    };
    dispatch(addToCart(result));
  };

  useEffect(() => {
    if (!selectedColor && colors?.length) {
      setSelectedColor(colors[0]);
    }
  }, [selectedColor, colors]);

  return {
    product,
    isLoading,
    isError,
    error,
    category,
    colors,
    sizes,
    selectedSize,
    selectedColor,
    isProductInCart,
    handleAddToCart,
    handleSelectColor,
    handleSelectSize,
  };
};
