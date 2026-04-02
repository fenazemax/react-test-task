import { List, Text } from "../../../shared/ui";
import { CartItem } from "../../../entities/cart-item";
import { useCartData } from "../model";
import cl from "./cart-data.module.scss";
import classNames from "classnames/bind";

const BLOCK_NAME = "CartData";
const cn = classNames.bind(cl);

const CartData = () => {
  const {
    products,
    totalCartCost,
    totalItemCost,
    handleRemoveFromCart,
    handleDecrementQuantity,
    handleIncrementQuantity,
  } = useCartData();

  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <List
        items={products}
        renderItem={(cartItem) => (
          <CartItem
            cartItem={cartItem}
            onRemove={handleRemoveFromCart}
            onDecrement={handleDecrementQuantity}
            onIncrement={handleIncrementQuantity}
            totalItemCost={totalItemCost}
          />
        )}
        keyExtractor={(cartItem) => cartItem.id}
      />

      <Text>Общая стоимость товаров: {totalCartCost}</Text>

      <div>{products.length === 0 && <Text>Корзина пуста</Text>}</div>
    </div>
  );
};

export default CartData;
