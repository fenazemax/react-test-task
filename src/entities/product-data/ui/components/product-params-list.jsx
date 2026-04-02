import { AppButton, List } from "../../../../shared/ui";

const ProductParamsList = ({
  onSelectColor,
  colors,
  sizes,
  onSelectSize,
  isDisabled,
  currentSize,
  currentColor,
  divClassname,
}) => {
  return (
    <div className={divClassname}>
      <List
        items={colors}
        keyExtractor={(color) => color.id}
        renderItem={(color) => (
          <AppButton
            onClick={(e) => onSelectColor(color, e)}
            active={color.id === currentColor?.id}
          >
            {color.name}
          </AppButton>
        )}
      />
      <List
        items={sizes}
        keyExtractor={(size) => size.id}
        renderItem={(size) => (
          <AppButton
            active={size.id === currentSize?.id}
            onClick={(e) => onSelectSize(size, e)}
            disabled={isDisabled(size.id)}
          >
            {size.name}
          </AppButton>
        )}
      />
    </div>
  );
};

export default ProductParamsList;
