import { useEffect, useState } from "react";
import { BsCart3 } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import NavLinks from "./NavLinks";
import { useDispatch, useSelector } from "react-redux";
import { selectTotalItems } from "../features/cart/cartSelectors";
import { goToNextTheme } from "../features/user/userSlice";
import { themes } from "../utils/themes";

function Navbar() {
  const [showLinks, setShowLinks] = useState(false);

  const currentThemeName = useSelector((state) => state.user.theme);
  const totalItems = useSelector(selectTotalItems);
  const dispatch = useDispatch();

  const nextTheme =
    themes[
      (themes.findIndex((theme) => theme.name === currentThemeName) + 1) %
        themes.length
    ];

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
        V
      </NavLink>
      <ul className="hidden lg:block">
        <NavLinks />
      </ul>
      <button
        className="size-6"
        style={{ backgroundColor: nextTheme.color }}
        onClick={() => dispatch(goToNextTheme())}
      ></button>
      <NavLink to="/cart">
        <div>{totalItems}</div>
        <BsCart3 />
      </NavLink>
    </>
  );
}

export default Navbar;
