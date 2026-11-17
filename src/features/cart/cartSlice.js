import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: [], shippingCost: 500 };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {},
    updateItem: (state, action) => {},
    removeItem: (state, action) => {},
    clearCart: (state) => {},
  },
});

export const { addItem, updateItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
