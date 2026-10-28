import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <Link to="/login">Sign in/Guest</Link>
      <Link to="/register">Create an Account</Link>
    </>
  );
}

export default Header;
