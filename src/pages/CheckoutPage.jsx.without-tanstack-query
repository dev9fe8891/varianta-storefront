import { useActionData, useLoaderData, useNavigation } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  selectCartItems,
  selectTotalItems,
} from "../features/cart/cartSelectors";

import {
  CartSummary,
  SectionTitle,
  ShippingForm,
  CartChangesNotice,
} from "../components";

import useCartValidation from "../hooks/useCartValidation";

function CheckoutPage() {
  const { cartVariants } = useLoaderData();

  const actionData = useActionData();
  const navigation = useNavigation();

  const totalItems = useSelector(selectTotalItems);
  const cartItems = useSelector(selectCartItems);

  const { cartChanges, isCartValidated } = useCartValidation(
    cartItems,
    cartVariants,
  );

  const serverChanges = actionData?.cartChanges ?? {};

  const allCartChanges = {
    ...cartChanges,
    ...serverChanges,
  };

  if (navigation.state === "submitting") {
    return <div>Placing order...</div>;
  }

  if (navigation.state === "loading" || !isCartValidated) {
    return <div>Checking cart...</div>;
  }

  if (totalItems === 0) {
    return (
      <>
        <SectionTitle text="Checkout" />

        <CartChangesNotice changes={allCartChanges} />

        <div>Cart is empty</div>
      </>
    );
  }

  return (
    <>
      <SectionTitle text="Place your order" />

      <CartChangesNotice changes={allCartChanges} />

      <ShippingForm />

      <CartSummary />
    </>
  );
}

export default CheckoutPage;
