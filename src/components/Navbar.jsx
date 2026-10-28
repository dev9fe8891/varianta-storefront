import { useState } from "react";
import { BsCart3 } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import NavLinks from "./NavLinks";

function Navbar() {
  const [showLinks, setShowLinks] = useState(false);

  return (
    <>
      <button
        className="lg:hidden"
        onClick={() => setShowLinks((prev) => !prev)}
      >
        <FaBarsStaggered />
      </button>
      {showLinks && (
        <ul className="lg:hidden">
          <NavLinks />
        </ul>
      )}
      <NavLink to="/" className="hidden lg:block">
        C
      </NavLink>
      <ul className="hidden lg:block">
        <NavLinks />
      </ul>
      <NavLink to="/cart">
        <div>5</div>
        <BsCart3 />
      </NavLink>
    </>
  );
}

export default Navbar;
