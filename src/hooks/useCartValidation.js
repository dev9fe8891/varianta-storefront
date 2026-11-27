import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { removeItem, updateItem } from "../features/cart/cartSlice";

function useCartValidation(cartItems, cartVariants) {
  const [cartChanges, setCartChanges] = useState({});
  const [isCartValidated, setIsCartValidated] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const changes = {};

    const variantsById = new Map(
      cartVariants.map((variant) => [variant.variantId, variant]),
    );

    for (const item of cartItems) {
      const variant = variantsById.get(item.variantId);

      if (!variant) continue;

      const itemChanges = {
        productTitle: item.title,
      };

      // Check stock availability
      if (variant.stock <= 0) {
        itemChanges.outOfStock = true;

        changes[item.variantId] = itemChanges;

        dispatch(removeItem({ variantId: item.variantId }));

        continue;
      }

      const updates = {
        variantId: item.variantId,
      };

      // Check price changes
      if (item.price !== variant.price) {
        itemChanges.priceChanged = {
          oldValue: item.price,
          newValue: variant.price,
        };

        updates.price = variant.price;
      }

      // Check stock changes
      if (item.quantity > variant.stock) {
        itemChanges.stockChanged = {
          oldValue: item.quantity,
          newValue: variant.stock,
        };

        updates.quantity = variant.stock;
      }

      if (Object.keys(itemChanges).length > 1) {
        changes[item.variantId] = itemChanges;
      }

      if (Object.keys(updates).length > 1) {
        dispatch(updateItem(updates));
      }
    }

    setCartChanges((prev) => {
      const next = { ...prev };

      for (const [variantId, itemChanges] of Object.entries(changes)) {
        next[variantId] = {
          ...next[variantId],
          ...itemChanges,
        };
      }

      return next;
    });

    setIsCartValidated(true);
  }, [cartItems, cartVariants, dispatch]);

  return { cartChanges, isCartValidated };
}

export default useCartValidation;
