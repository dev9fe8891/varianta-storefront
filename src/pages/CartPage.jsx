import { useSelector } from "react-redux";
import { useLoaderData } from "react-router-dom";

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

import { useDispatch } from "react-redux";

import useCartValidation from "../hooks/useCartValidation";

function CartPage() {
  const { cartVariants } = useLoaderData();

  const dispatch = useDispatch();

  const totalItems = useSelector(selectTotalItems);
  const cartItems = useSelector(selectCartItems);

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

  const hasOutOfStock = Object.values(cartChanges).some(
    (changes) => changes.outOfStock,
  );

  if (!isCartValidated) {
    return <div>Checking cart...</div>;
  }

  if (totalItems === 0 && !hasOutOfStock) {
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
          <CheckoutLink />
        </>
      )}
    </>
  );
}

export default CartPage;
