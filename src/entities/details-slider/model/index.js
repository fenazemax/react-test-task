import { useState } from "react";

export const useDetaislSlider = ({ images = [] }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const handleNextSlide = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePrevSlide = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return {
    currentImage,
    handleNextSlide,
    handlePrevSlide,
  };
};
