import { Form, Link } from "react-router-dom";
import FormInput from "../components/FormInput";
import SubmitBtn from "../components/SubmitBtn";

function LoginPage() {
  return (
    <Form method="POST">
      <div>Login</div>
      <FormInput id="email" label="email" type="email" name="email" />
      <FormInput
        id="password"
        label="password"
        type="password"
        name="password"
      />
      <SubmitBtn text="login" />
      <button type="button">guest user</button>
      <div>
        Not a member yet? <Link to="/register">register</Link>
      </div>
    </Form>
  );
}

export default LoginPage;
