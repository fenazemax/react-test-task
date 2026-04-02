import classNames from "classnames/bind";
import cl from "./search-options.module.scss";
import { AppButton, Text } from "../../../shared/ui";

const BLOCK_NAME = "SearchOptions";
const cn = classNames.bind(cl);

const SearchOptions = ({
  value,
  onChangeValue,
  direction,
  onSwitch,
  onChangeStock,
  isInStock,
}) => {
  return (
    <div className={cn(`${BLOCK_NAME}__container`)}>
      <input
        className={cn(`${BLOCK_NAME}__input-search`)}
        value={value}
        onChange={(e) => onChangeValue(e)}
        placeholder="Поиск"
      />
      <AppButton type="" onClick={onSwitch}>
        Сортировка по цене: {direction === "asc" ? "↓" : "↑"}
      </AppButton>
      <label className={cn(`${BLOCK_NAME}__input-wrapper`)}>
        <Text>в наличии</Text>
        <input type="checkbox" checked={isInStock} onChange={onChangeStock} />
      </label>
    </div>
  );
};

export default SearchOptions;
