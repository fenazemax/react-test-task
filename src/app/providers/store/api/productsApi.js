import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  getCategory,
  getProduct,
  getProducts,
  getSizes,
} from "../../../../services/api";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getProducts: builder.query({
      queryFn: async () => {
        const data = await getProducts();
        return { data };
      },
    }),
    getSizes: builder.query({
      queryFn: async () => {
        const data = await getSizes();
        return { data };
      },
    }),
    getProduct: builder.query({
      queryFn: async ({ id }) => {
        const data = await getProduct(id);
        return { data };
      },
    }),
    //
    getCategory: builder.query({
      queryFn: async ({ id }) => {
        const data = await getCategory(id);
        return { data };
      },
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useGetSizesQuery,
  useGetCategoryQuery,
} = productsApi;
