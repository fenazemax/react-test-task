import classNames from "classnames/bind";
import cl from "./list.module.scss";
import { useLocation, useNavigate } from "react-router-dom";

const BLOCK_NAME = "List";
const cn = classNames.bind(cl);

const List = ({ items = [], renderItem, keyExtractor }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (id) => {
    if (location.pathname === "/cart") return;

    navigate(`/product/${id}`);
  };

  return (
    <ul className={cn(`${BLOCK_NAME}`)}>
      {items.map((item, index) => (
        <li
          key={keyExtractor ? keyExtractor(item, index) : index}
          className={cn(`${BLOCK_NAME}__item`)}
          onClick={() => handleNavigate(item.id)}
        >
          {renderItem(item, index)}
        </li>
      ))}
    </ul>
  );
};

export default List;
