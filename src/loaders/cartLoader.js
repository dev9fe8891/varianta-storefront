import api from "../lib/axios";
import { selectCartItems } from "../features/cart/cartSelectors";
import { store } from "../store";

export const cartLoader = async () => {
  const cartItems = selectCartItems(store.getState());

  const cartVariants = await Promise.all(
    cartItems.map(async (item) => {
      try {
        const response = await api.get(
          `products/${item.productId}/variants/${item.variantId}`,
        );

        const { id: variantId, price, stock } = response.data;

        return {
          variantId,
          price,
          stock,
        };
      } catch (error) {
        if (error.response?.status === 404) {
          return {
            variantId: item.variantId,
            unavailable: true,
          };
        }

        throw error;
      }
    }),
  );

  return { cartVariants };
};
