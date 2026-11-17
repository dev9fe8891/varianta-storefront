import { useEffect, useState } from "react";
import { BsCart3 } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import NavLinks from "./NavLinks";
import { useSelector } from "react-redux";
import { selectTotalItems } from "../features/cart/cartSelectors";

const themes = [
  { name: "Darya", color: "#A8DADC" },
  { name: "Zeytoon", color: "#606C38" },
  { name: "Sorkh", color: "#C1121F" },
  { name: "Aseman", color: "#669BBC" },
  { name: "Shab", color: "#1D3557" },
  { name: "Gandom", color: "#DDA15E" },
  { name: "Golabi", color: "#FFAFCC" },
  { name: "Yas", color: "#B7B7A4" },
  { name: "Narenji", color: "#F77F00" },
  { name: "Laleh", color: "#9D4EDD" },
];

function Navbar() {
  const [showLinks, setShowLinks] = useState(false);
  const [currentThemeIndex, setCurrentThemeIndex] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedIndex = themes.findIndex((theme) => theme.name === savedTheme);

    return savedIndex === -1 ? 0 : savedIndex;
  });

  const currentTheme = themes[currentThemeIndex];
  const nextTheme = themes[(currentThemeIndex + 1) % themes.length];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme.name);
    localStorage.setItem("theme", currentTheme.name);
  }, [currentTheme.name]);

  const totalItems = useSelector(selectTotalItems);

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
        onClick={() =>
          setCurrentThemeIndex((prev) => (prev + 1) % themes.length)
        }
      ></button>
      <NavLink to="/cart">
        <div>{totalItems}</div>
        <BsCart3 />
      </NavLink>
    </>
  );
}

export default Navbar;
