import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice";
import userReducer from "./features/user/userSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
  },
});

document.documentElement.setAttribute(
  "data-theme",
  store.getState().user.theme,
);

let previousState = store.getState();

store.subscribe(() => {
  const currentState = store.getState();

  if (currentState.cart !== previousState.cart) {
    localStorage.setItem("cart", JSON.stringify(currentState.cart));
  }

  if (currentState.user.theme !== previousState.user.theme) {
    document.documentElement.setAttribute(
      "data-theme",
      currentState.user.theme,
    );

    localStorage.setItem("theme", currentState.user.theme);
  }

  previousState = currentState;
});
