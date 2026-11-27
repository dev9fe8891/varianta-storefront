import { useSelector } from "react-redux";
import { useLoaderData } from "react-router-dom";

import {
  selectCartItems,
  selectTotalItems,
} from "../features/cart/cartSelectors";

import {
  CartSummary,
  SectionTitle,
  ShippingForm,
  SubmitBtn,
} from "../components";

import useCartValidation from "../hooks/useCartValidation";

import CartChangesNotice from "../components/CartChangesNotice";

function CheckoutPage() {
  const { cartVariants } = useLoaderData();

  const totalItems = useSelector(selectTotalItems);
  const cartItems = useSelector(selectCartItems);

  const { cartChanges, isCartValidated } = useCartValidation(
    cartItems,
    cartVariants,
  );

  if (!isCartValidated) {
    return <div>Checking cart...</div>;
  }

  if (totalItems === 0) {
    return (
      <>
        <SectionTitle title="Checkout" />

        <CartChangesNotice changes={cartChanges} />

        <div>Cart is empty</div>
      </>
    );
  }

  return (
    <>
      <SectionTitle title="Place your order" />

      <CartChangesNotice changes={cartChanges} />

      <ShippingForm />

      <CartSummary />
    </>
  );
}

export default CheckoutPage;
