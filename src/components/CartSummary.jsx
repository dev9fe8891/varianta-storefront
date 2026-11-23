import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  selectSubtotal,
  selectShippingCost,
  selectTax,
  selectTotal,
} from "../features/cart/cartSelectors";

import { formatPrice } from "../utils";

function CartSummary() {
  const authStatus = useSelector((state) => state.user.authStatus);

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

      {authStatus === "loading" ? null : authStatus === "authenticated" ? (
        <Link to="/checkout">Proceed to checkout</Link>
      ) : (
        <Link to="/login">Please login</Link>
      )}
    </>
  );
}

export default CartSummary;
