import { selectCartItems } from "../features/cart/cartSelectors";
import { store } from "../store";
import api from "../lib/axios";

export const cartLoader = async () => {
  const cartItems = selectCartItems(store.getState());

  const cartVariants = await Promise.all(
    cartItems.map(async (item) => {
      const response = await api.get(
        `products/${item.productId}/variants/${item.variantId}`,
      );

      const { id: variantId, price, stock } = response.data;

      return { variantId, price, stock };
    }),
  );

  return { cartVariants };
};
