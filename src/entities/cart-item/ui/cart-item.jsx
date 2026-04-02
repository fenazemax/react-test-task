import { DetailsSlider } from "../../details-slider";
import { AppButton, Text } from "../../../shared/ui";
import classNames from "classnames/bind";
import cl from "./cart-item.module.scss";

const BLOCK_NAME = "CartItem";
const cn = classNames.bind(cl);

const CartItem = ({
  cartItem,
  onRemove,
  onIncrement,
  onDecrement,
  totalItemCost,
}) => {
  return (
    <div className={cn(`${BLOCK_NAME}`)}>
      <DetailsSlider images={cartItem.color.images}>
        {cartItem.product.id}
      </DetailsSlider>

      <div className={cn(`${BLOCK_NAME}__container-text`)}>
        <Text>Цвет: {cartItem.color?.name}</Text>
        <Text>стоимость: {totalItemCost(cartItem)}</Text>
        <Text>размер: {cartItem.size?.name}</Text>
      </div>

      <div className={cn(`${BLOCK_NAME}__button-wrapper`)}>
        <AppButton onClick={(e) => onDecrement({ id: cartItem.id, e })}>
          -
        </AppButton>
        <Text>{cartItem.quantity}</Text>
        <AppButton onClick={(e) => onIncrement({ id: cartItem.id, e })}>
          +
        </AppButton>
      </div>

      <AppButton type="error" onClick={(e) => onRemove({ id: cartItem.id, e })}>
        Удалить
      </AppButton>
    </div>
  );
};

export default CartItem;
