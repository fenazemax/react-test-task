import { useDispatch, useSelector } from "react-redux";
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "../../../app/providers/store/slices/cart-slice/cart-slice";

export const useCartData = () => {
  const products = useSelector((state) => state.cart.products);
  const dispatch = useDispatch();
  const totalItemCost = (cartItem) => {
    return Number(cartItem.color.price) * cartItem.quantity;
  };

  const totalCartCost = products.reduce((acc, item) => {
    return acc + Number(item.color.price) * item.quantity;
  }, 0);

  const handleRemoveFromCart = ({ id, e }) => {
    e.stopPropagation();
    dispatch(removeFromCart(id));
  };

  const handleIncrementQuantity = ({ id }) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrementQuantity = ({ id }) => {
    dispatch(decrementQuantity(id));
  };

  return {
    products,
    totalCartCost,
    handleRemoveFromCart,
    handleIncrementQuantity,
    handleDecrementQuantity,
    totalItemCost,
  };
};
