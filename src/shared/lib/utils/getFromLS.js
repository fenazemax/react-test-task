export const getFromLS = () => {
  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
};
