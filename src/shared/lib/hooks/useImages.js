import { useMemo } from "react";

export const useImages = (colors = []) => {
  return useMemo(
    () => colors.map(({ images }) => images.map((image) => image)).flat(),
    [colors],
  );
};
