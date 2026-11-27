export const selectCartItems = (state) => state.cart.items;

export const selectTotalItems = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectSubtotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.quantity * item.price,
    0,
  );

export const selectShippingCost = (state) => state.cart.shippingCost;

export const selectTax = (state) => Math.round(selectSubtotal(state) * 0.1);

export const selectTotal = (state) =>
  selectSubtotal(state) + selectShippingCost(state) + selectTax(state);

export const selectCartItemByVariantId = (state, variantId) =>
  state.cart.items.find((item) => item.variantId === variantId);
