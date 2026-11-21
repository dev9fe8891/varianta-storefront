import { Form, Link, redirect } from "react-router-dom";
import { FormInput, SubmitBtn } from "../components";
import api from "../lib/axios";
import { toast } from "react-toastify";
import { store } from "../store";
import { loginUser } from "../features/user/userSlice";

export const action = async ({ request }) => {
  const formData = await request.formData();
  const userData = Object.fromEntries(formData);

  try {
    const response = await api.post("/auth/register", userData);

    store.dispatch(loginUser(response.data));

    toast.success("Your account has been created successfully.");

    return redirect("/");
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      "We couldn't create your account. Please try again.";

    toast.error(errorMessage);

    return null;
  }
};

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
