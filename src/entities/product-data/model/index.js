export const useProductData = ({ selectedColor, product, selectedSize }) => {
  const availableSizes = selectedColor?.sizes ?? [];

  const images = selectedColor?.images ?? [];

  const isSizeDisabled = (sizeId) => {
    return !availableSizes.includes(sizeId);
  };

  const id = `${product?.id}_${selectedColor?.id}_${selectedSize?.id}`;

  return {
    images,
    isSizeDisabled,
    id,
  };
};
