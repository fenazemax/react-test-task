export const isInStock = (product) => {
  return product.colors?.some((color) => color.sizes?.length > 0);
};
