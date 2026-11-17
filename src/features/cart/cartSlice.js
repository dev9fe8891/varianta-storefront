import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: [], shippingCost: 500 };

const getInitialState = () => {
  try {
    const savedCart = localStorage.getItem("cart");

    return savedCart
      ? { ...initialState, ...JSON.parse(savedCart) }
      : initialState;
  } catch {
    return initialState;
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: getInitialState(),
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.variantId === action.payload.variantId,
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    updateItem: (state, action) => {},
    removeItem: (state, action) => {},
    clearCart: (state) => {},
  },
});

export const { addItem, updateItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
