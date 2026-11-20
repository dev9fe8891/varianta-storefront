import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const links = [
  { id: 1, path: "/", label: "Home" },
  { id: 2, path: "/about", label: "About" },
  { id: 3, path: "/products", label: "Products" },
  { id: 4, path: "/cart", label: "Cart" },
  { id: 5, path: "/checkout", label: "Checkout", requiresAuth: true },
  { id: 6, path: "/orders", label: "Orders", requiresAuth: true },
];

function NavLinks() {
  const user = useSelector((state) => state.user.currentUser);

  return links.map((link) => {
    const { id, path, label } = link;

    if (link.requiresAuth && !user) return null;

    return (
      <li key={id}>
        <NavLink to={path}>{label}</NavLink>
      </li>
    );
  });
}

export default NavLinks;
