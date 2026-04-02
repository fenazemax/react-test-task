import { useNavigationMenu } from "../model";
import { AppButton } from "../../../shared/ui";
import classNames from "classnames/bind";
import cl from "./navigation-menu.module.scss";

const BLOCK_NAME = "NavigationMenu";
const cn = classNames.bind(cl);

const NavigationMenu = () => {
  const { navigationTitle, handleNavigate, handleNavigateBack } =
    useNavigationMenu();

  return (
    <nav className={cn(`${BLOCK_NAME}`)}>
      <AppButton onClick={(e) => handleNavigateBack(e)}>Назад</AppButton>
      <AppButton onClick={handleNavigate}>{navigationTitle}</AppButton>
    </nav>
  );
};

export default NavigationMenu;
