import { Outlet } from "react-router-dom";
import { NavigationMenu } from "../widgets/navigationMenu";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { setToLS } from "../shared/lib/utils/setToLs";

const App = () => {
  const products = useSelector((state) => state.cart.products);

  useEffect(() => {
    setToLS(products);
  }, [products]);

  return (
    <>
      <header>
        <NavigationMenu />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default App;
