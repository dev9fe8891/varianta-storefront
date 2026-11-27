import { Form } from "react-router-dom";
import FormInput from "./FormInput";
import SubmitBtn from "./SubmitBtn";

function ShippingForm() {
  return (
    <Form method="post">
      <div>Shipping Information</div>

      <FormInput
        id="recipientName"
        label="Full Name"
        type="text"
        name="recipientName"
      />

      <FormInput
        id="shippingAddress"
        label="Address"
        type="text"
        name="shippingAddress"
      />

      <SubmitBtn label="Place order" />
    </Form>
  );
}

export default ShippingForm;
