import { Form, Link, redirect, useNavigate } from "react-router-dom";
import { FormInput, SubmitBtn } from "../components";
import api from "../lib/axios";
import { store } from "../store";
import { loginUser } from "../features/user/userSlice";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";

export const action = async ({ request }) => {
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);

  try {
    const response = await api.post("/auth/login", credentials);

    store.dispatch(loginUser(response.data));

    toast.success("You have been logged in successfully.");

    return redirect("/");
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      "We couldn't log you in. Please try again.";

    toast.error(errorMessage);

    return null;
  }
};

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const loginAsGuest = async () => {
    try {
      const response = await api.post("/auth/login", {
        email: "guest@example.com",
        password: "guestpassword",
      });
      dispatch(loginUser(response.data));
      toast.success("You have been logged in as a guest.");
      navigate("/");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "We couldn't log you in as a guest. Please try again.";
      toast.error(errorMessage);
    }
  };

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
      <SubmitBtn label="login" />
      <button type="button" onClick={loginAsGuest}>
        Continue as Guest
      </button>
      <div>
        Not a member yet? <Link to="/register">register</Link>
      </div>
    </Form>
  );
}

export default LoginPage;
