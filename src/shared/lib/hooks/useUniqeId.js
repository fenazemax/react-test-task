export const useUniqeId = ({ productId, colorId, sizeId }) => {
  return `${productId}_${colorId}_${sizeId}`;
};
