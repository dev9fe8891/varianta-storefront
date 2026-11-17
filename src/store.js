import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

let previousCart = store.getState().cart;

store.subscribe(() => {
  const currentCart = store.getState().cart;

  if (currentCart !== previousCart) {
    localStorage.setItem("cart", JSON.stringify(currentCart));
    previousCart = currentCart;
  }
});
