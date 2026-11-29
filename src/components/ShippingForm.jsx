import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";

import FormInput from "./FormInput";
import SubmitBtn from "./SubmitBtn";

import { store } from "../store";
import api from "../lib/axios";

import { clearCart, removeItem } from "../features/cart/cartSlice";
import { selectTotal } from "../features/cart/cartSelectors";
import { logoutUser } from "../features/user/userSlice";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();

    const recipientName = formData.get("recipientName");
    const shippingAddress = formData.get("shippingAddress");

    const state = store.getState();
    const cartItems = state.cart.items;

    const items = cartItems.map((item) => ({
      variantId: item.variantId,
      quantity: item.quantity,
      expectedUnitPrice: item.price,
    }));

    const expectedTotal = selectTotal(state);

    try {
      await api.post("/orders", {
        recipientName,
        shippingAddress,
        items,
        expectedTotal,
      });

      await queryClient.invalidateQueries({
        queryKey: ["orders", "list"],
      });

      store.dispatch(clearCart());

      toast.success("Your order has been placed successfully.");

      return redirect("/orders");
    } catch (error) {
      const status = error.response?.status;
      const errorMessage =
        error.response?.data?.message || "Unable to place your order.";

      if (status === 401) {
        store.dispatch(logoutUser());
        store.dispatch(clearCart());

        queryClient.removeQueries({
          queryKey: ["orders"],
        });

        toast.error("Your session has expired. Please log in again.");

        return redirect("/login");
      }

      const missingVariantIds =
        error.response?.data?.details?.missingVariantIds;

      // Variant no longer exists
      if (status === 404 && missingVariantIds) {
        const missingIds = new Set(missingVariantIds);
        const cartChanges = {};

        for (const item of cartItems) {
          if (!missingIds.has(item.variantId)) continue;

          cartChanges[item.variantId] = {
            productTitle: item.title,
            unavailable: true,
          };

          store.dispatch(removeItem({ variantId: item.variantId }));
        }

        toast.error(errorMessage);

        return { cartChanges };
      }

      toast.error(errorMessage);

      return null;
    }
  };

function ShippingForm() {
  return (
    <Form method="post">
      <div>Shipping Information</div>

      <FormInput
        id="recipientName"
        label="Full Name"
        type="text"
        name="recipientName"
        required
      />

      <FormInput
        id="shippingAddress"
        label="Address"
        type="text"
        name="shippingAddress"
        required
      />

      <SubmitBtn label="Place order" />
    </Form>
  );
}

export default ShippingForm;
