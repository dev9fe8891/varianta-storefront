import { Form, Link } from "react-router-dom";
import { FormInput, SubmitBtn } from "../components";

function RegisterPage() {
  return (
    <Form method="POST">
      <div>Register</div>
      <FormInput id="name" label="name" type="text" name="name" />
      <FormInput id="email" label="email" type="email" name="email" />
      <FormInput
        id="password"
        label="password"
        type="password"
        name="password"
      />
      <SubmitBtn label="register" />
      <div>
        Already a member? <Link to="/login">login</Link>
      </div>
    </Form>
  );
}

export default RegisterPage;
