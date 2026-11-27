import { useSelector } from "react-redux";

import {
  selectSubtotal,
  selectShippingCost,
  selectTax,
  selectTotal,
} from "../features/cart/cartSelectors";

import { formatPrice } from "../utils";

function CartSummary() {
  const subtotal = useSelector(selectSubtotal);
  const shippingCost = useSelector(selectShippingCost);
  const tax = useSelector(selectTax);
  const total = useSelector(selectTotal);

  return (
    <>
      <div>Order Summary</div>

      <div>Subtotal: {formatPrice(subtotal)}</div>

      <div>Shipping: {formatPrice(shippingCost)}</div>

      <div>Tax (10%): {formatPrice(tax)}</div>

      <div>Total: {formatPrice(total)}</div>
    </>
  );
}

export default CartSummary;
