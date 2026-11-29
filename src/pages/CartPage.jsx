import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";

import {
  selectCartItems,
  selectTotalItems,
} from "../features/cart/cartSelectors";

import { removeItem, updateItem } from "../features/cart/cartSlice";

import {
  SectionTitle,
  CartItem,
  CartSummary,
  CartChangesNotice,
  CheckoutLink,
} from "../components";

import useCartValidation from "../hooks/useCartValidation";
import { cartVariantsQuery } from "../queries/cart";

function CartPage() {
  const dispatch = useDispatch();

  const totalItems = useSelector(selectTotalItems);
  const cartItems = useSelector(selectCartItems);

  const { data: cartVariants = [] } = useQuery(cartVariantsQuery(cartItems));

  const { cartChanges, isCartValidated } = useCartValidation(
    cartItems,
    cartVariants,
  );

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

  const hasUnavailableItems = Object.values(cartChanges).some(
    (changes) => changes.outOfStock || changes.unavailable,
  );

  const variantsById = new Map(
    cartVariants.map((variant) => [variant.variantId, variant]),
  );

  if (!isCartValidated) {
    return <div>Checking cart...</div>;
  }

  if (totalItems === 0 && !hasUnavailableItems) {
    return <div>Cart is empty</div>;
  }

  return (
    <>
      <SectionTitle text="Shopping Cart" />

      <CartChangesNotice
        changes={cartChanges}
        includeAvailableChanges={false}
      />

      {totalItems > 0 && (
        <>
          <div>
            {cartItems.map((item) => {
              const variant = variantsById.get(item.variantId);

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
          <CheckoutLink />
        </>
      )}
    </>
  );
}

export default CartPage;
