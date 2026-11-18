import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLoaderData } from "react-router-dom";

import {
  selectCartItems,
  selectTotalItems,
} from "../features/cart/cartSelectors";

import { removeItem, updateItem } from "../features/cart/cartSlice";

import { SectionTitle, CartItem, CartSummary } from "../components";

import { store } from "../store";
import api from "../lib/axios";

export const loader = async () => {
  const cartItems = selectCartItems(store.getState());

  const cartVariants = await Promise.all(
    cartItems.map(async (item) => {
      const response = await api.get(
        `products/${item.productId}/variants/${item.variantId}`,
      );

      const variant = response.data;

      const { id: variantId, price, stock } = variant;

      return { variantId, price, stock };
    }),
  );

  return { cartVariants };
};

function CartPage() {
  const totalItems = useSelector(selectTotalItems);
  const cartItems = useSelector(selectCartItems);

  const dispatch = useDispatch();
  const { cartVariants } = useLoaderData();

  const [cartChanges, setCartChanges] = useState({});

  useEffect(() => {
    const changes = {};

    for (const item of cartItems) {
      const variant = cartVariants.find(
        (variant) => variant.variantId === item.variantId,
      );

      if (!variant) continue;

      const itemChanges = {};
      const updates = { variantId: item.variantId };

      if (item.price !== variant.price) {
        itemChanges.priceChanged = {
          oldValue: item.price,
          newValue: variant.price,
        };

        updates.price = variant.price;
      }

      if (item.quantity > variant.stock) {
        if (variant.stock > 0) {
          itemChanges.stockChanged = {
            oldValue: item.quantity,
            newValue: variant.stock,
          };

          updates.quantity = variant.stock;
        } else {
          itemChanges.outOfStock = true;
        }
      }

      if (Object.keys(itemChanges).length > 0) {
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
  }, [cartItems, cartVariants, dispatch]);

  const handleQuantityChange = (variantId, quantity) => {
    dispatch(
      updateItem({
        variantId,
        quantity: Number(quantity),
      }),
    );
  };

  const handleRemoveItem = (variantId) => {
    dispatch(removeItem({ variantId }));
  };

  if (totalItems === 0) {
    return <div>Cart is empty</div>;
  }

  return (
    <>
      <SectionTitle text="Shopping Cart" />

      <div>
        {cartItems.map((item) => {
          const variant = cartVariants.find(
            (variant) => variant.variantId === item.variantId,
          );

          return (
            <CartItem
              key={item.variantId}
              item={item}
              availableQuantity={variant?.stock ?? 0}
              changes={cartChanges[item.variantId]}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemoveItem}
            />
          );
        })}
      </div>

      <CartSummary />
    </>
  );
}

export default CartPage;
