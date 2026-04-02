export const getMinPrice = (product) => {
  if (!product.colors?.length) return Infinity;

  return Math.min(...product.colors.map((c) => Number(c.price)));
};
