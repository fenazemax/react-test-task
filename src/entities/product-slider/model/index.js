import { useState } from "react";

export const useProductSlider = (colors) => {
  const [index, setIndex] = useState(0);

  const handleNext = (e) => {
    e.stopPropagation();

    setIndex((prev) => (prev === colors.length - 1 ? prev : prev + 1));
  };

  const handlePrev = (e) => {
    e.stopPropagation();

    setIndex((prev) => (prev === 0 ? prev : prev - 1));
  };

  return {
    index,
    handleNext,
    handlePrev,
  };
};
