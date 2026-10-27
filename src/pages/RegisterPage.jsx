import { Form, Link } from "react-router-dom";
import FormInput from "../components/FormInput";
import SubmitBtn from "../components/SubmitBtn";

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
      <SubmitBtn text="register" />
      <div>
        Already a member? <Link to="/login">login</Link>
      </div>
    </Form>
  );
}

export default RegisterPage;
