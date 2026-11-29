import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import { removeItem, updateItem } from "../features/cart/cartSlice";

function useCartValidation(cartItems, cartVariants) {
  const [validationResult, setValidationResult] = useState({
    variants: null,
    changes: {},
  });

  const dispatch = useDispatch();

  const cartItemsRef = useRef(cartItems);
  cartItemsRef.current = cartItems;

  useEffect(() => {
    const changes = {};

    const variantsById = new Map(
      cartVariants.map((variant) => [variant.variantId, variant]),
    );

    for (const item of cartItemsRef.current) {
      const variant = variantsById.get(item.variantId);

      const itemChanges = {
        productTitle: item.title,
      };

      // Check variant availability
      if (!variant || variant.unavailable) {
        itemChanges.unavailable = true;
        changes[item.variantId] = itemChanges;

        dispatch(removeItem({ variantId: item.variantId }));
        continue;
      }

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

    setValidationResult((previousResult) => {
      // Preserve unavailable items that were already removed from the cart.
      const previousUnavailableChanges = Object.fromEntries(
        Object.entries(previousResult.changes).filter(
          ([variantId, itemChanges]) =>
            (itemChanges.unavailable || itemChanges.outOfStock) &&
            !cartItemsRef.current.some((item) => item.variantId === variantId),
        ),
      );

      return {
        variants: cartVariants,
        changes: {
          ...previousUnavailableChanges,
          ...changes,
        },
      };
    });
  }, [cartVariants, dispatch]);

  const isCartValidated = validationResult.variants === cartVariants;

  const cartChanges = isCartValidated ? validationResult.changes : {};

  return {
    cartChanges,
    isCartValidated,
  };
}

export default useCartValidation;
