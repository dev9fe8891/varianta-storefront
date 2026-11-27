import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function CheckoutLink() {
  const authStatus = useSelector((state) => state.user.authStatus);

  if (authStatus === "loading") return null;

  return authStatus === "authenticated" ? (
    <Link to="/checkout">Proceed to checkout</Link>
  ) : (
    <Link to="/login">Please login</Link>
  );
}

export default CheckoutLink;
