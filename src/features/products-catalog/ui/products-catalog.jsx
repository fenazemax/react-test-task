import { List, Loader, Text } from "../../../shared/ui";
import classNames from "classnames/bind";
import cl from "./products-catalog.module.scss";
import { useProductsCatalog } from "../model";
import { SearchOptions } from "../../../entities/search-options";

const BLOCK_NAME = "ProductsCatalog";
const cn = classNames.bind(cl);

const ProductsCatalog = () => {
  const {
    renderItem,
    error,
    filteredProducts,
    handleChangeValue,
    isError,
    isLoading,
    value,
    direction,
    handleSwitch,
    keyExtractor,
    handleToggleStock,
    onlyInStock,
  } = useProductsCatalog();

  if (isLoading) return <Loader />;

  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <SearchOptions
        onChangeValue={handleChangeValue}
        value={value}
        direction={direction}
        onSwitch={handleSwitch}
        isInStock={onlyInStock}
        onChangeStock={handleToggleStock}
      />
      <List
        items={filteredProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
      {isError && <Text isError={isError}>Ошибка загрузки: {error} </Text>}
    </div>
  );
};

export default ProductsCatalog;
