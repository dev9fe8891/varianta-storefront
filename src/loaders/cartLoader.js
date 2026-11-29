import { selectCartItems } from "../features/cart/cartSelectors";
import { store } from "../store";
import { cartVariantsQuery } from "../queries/cart";

export const cartLoader = (queryClient) => async () => {
  const cartItems = selectCartItems(store.getState());

  if (cartItems.length === 0) {
    return { cartVariants: [] };
  }

  const cartVariants = await queryClient.fetchQuery(
    cartVariantsQuery(cartItems),
  );

  return { cartVariants };
};
