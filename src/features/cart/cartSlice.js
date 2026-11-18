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
    updateItem: (state, action) => {
      const { variantId, quantity, price } = action.payload;

      const item = state.items.find((item) => item.variantId === variantId);

      if (!item) return;

      if (quantity !== undefined) {
        item.quantity = quantity;
      }

      if (price !== undefined) {
        item.price = price;
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.variantId !== action.payload.variantId,
      );
    },
    clearCart: () => ({
      ...initialState,
      items: [],
    }),
  },
});

export const { addItem, updateItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
