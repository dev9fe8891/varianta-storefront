import api from "../lib/axios";

export const cartVariantsQuery = (cartItems) => ({
  queryKey: [
    "cart",
    "variants",
    cartItems.map(({ variantId }) => variantId).sort(),
  ],

  queryFn: async () => {
    return Promise.all(
      cartItems.map(async (item) => {
        try {
          const response = await api.get(
            `/products/${item.productId}/variants/${item.variantId}`,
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
  },

  staleTime: 0,
});
