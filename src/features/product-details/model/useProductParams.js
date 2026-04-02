import { useParams } from "react-router-dom";
import {
  useGetCategoryQuery,
  useGetProductQuery,
  useGetSizesQuery,
} from "../../../app/providers/store/api/productsApi";

export const useProductParams = () => {
  const { id } = useParams();
  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useGetProductQuery({ id });

  const categoryId = product?.categoryId;
  const colors = product?.colors;

  const { data: category } = useGetCategoryQuery(
    { id: categoryId },
    { skip: !categoryId },
  );

  const { data: sizes } = useGetSizesQuery();

  return {
    product,
    isLoading,
    isError,
    error,
    category,
    sizes,
    colors,
  };
};
