import { createSlice } from "@reduxjs/toolkit";
import { getFromLS } from "../../../../../shared/lib/utils/getFromLS";

const initialState = {
  products: getFromLS() || [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const item = action.payload;

      const existing = state.products.find(
        (p) =>
          p.product.id === item.product.id &&
          p.color.id === item.color.id &&
          p.size.id === item.size.id,
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.products.push({
          ...item,
          quantity: 1,
        });
      }
    },
    removeFromCart(state, action) {
      state.products = state.products.filter(
        (product) => product.id !== action.payload,
      );
    },
    incrementQuantity(state, action) {
      const item = state.products.find((p) => p.id === action.payload);
      if (item) item.quantity += 1;
    },

    decrementQuantity(state, action) {
      const item = state.products.find((p) => p.id === action.payload);

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;
export default cartSlice.reducer;
