import { useLocation, useNavigate } from "react-router-dom";

export const useNavigationMenu = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const handleNavigateBack = (e) => {
    e.stopPropagation();
    navigate(-1);
  };

  const navigationTitle = location.pathname === "/cart" ? "Главная" : "Корзина";

  const handleNavigate = () => {
    if (location.pathname === "/cart") {
      navigate("/");
      return;
    }
    navigate("cart");
  };

  return {
    navigationTitle,
    handleNavigate,
    handleNavigateBack,
  };
};
