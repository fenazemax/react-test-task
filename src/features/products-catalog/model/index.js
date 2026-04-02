import { useCallback, useEffect, useMemo, useState } from "react";
import { useGetProductsQuery } from "../../../app/providers/store/api/productsApi";
import ProductItem from "../../../entities/product-item/ui/product-item";
import { getMinPrice } from "../../../shared/lib/utils/getMinPrice";
import { isInStock } from "../../../shared/lib/utils/isInStock";

export const useProductsCatalog = () => {
  const { data: products, isLoading, isError, error } = useGetProductsQuery();

  const [value, setValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const [direction, setDirection] = useState("asc");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const handleChangeValue = (e) => {
    setValue(e.target.value);
  };

  const handleSwitch = () => {
    if (direction === "asc") {
      setDirection("desc");
      return;
    }
    setDirection("asc");
  };

  const handleToggleStock = () => {
    setOnlyInStock((prev) => !prev);
  };

  const sortedProducts = useMemo(() => {
    if (!products) return [];

    const sorted = [...products].sort((a, b) => {
      const priceA = getMinPrice(a);
      const priceB = getMinPrice(b);

      return direction === "asc" ? priceA - priceB : priceB - priceA;
    });

    return sorted;
  }, [products, direction]);

  const filteredProducts = useMemo(() => {
    return sortedProducts
      .filter((product) =>
        product.name.toLowerCase().includes(debouncedValue.toLowerCase()),
      )
      .filter((product) => (onlyInStock ? isInStock(product) : true));
  }, [sortedProducts, debouncedValue, onlyInStock]);

  const renderItem = useCallback(
    (product) => <ProductItem product={product} />,
    [],
  );

  const keyExtractor = useCallback((product) => product.id, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, 300);

    return () => clearTimeout(timer);
  }, [value]);

  return {
    filteredProducts,
    renderItem,
    keyExtractor,
    isError,
    isLoading,
    error,
    onlyInStock,
    value,
    handleChangeValue,
    handleToggleStock,
    handleSwitch,
    direction,
  };
};
