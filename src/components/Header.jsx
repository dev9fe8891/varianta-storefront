import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { logoutUser } from "../features/user/userSlice";
import { clearCart } from "../features/cart/cartSlice";
import api from "../lib/axios";
import { toast } from "react-toastify";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const user = useSelector((state) => state.user.currentUser);
  const authStatus = useSelector((state) => state.user.authStatus);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      dispatch(logoutUser());
      dispatch(clearCart());

      queryClient.removeQueries({
        queryKey: ["orders"],
      });

      toast.success("You have been logged out successfully.");

      navigate("/");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
  };

  if (authStatus === "loading") {
    return null;
  }

  return user ? (
    <>
      <div>Hello, {user.name}</div>
      <button onClick={handleLogout}>Logout</button>
    </>
  ) : (
    <>
      <Link to="/login">Sign in/Guest</Link>
      <Link to="/register">Create an Account</Link>
    </>
  );
}

export default Header;
