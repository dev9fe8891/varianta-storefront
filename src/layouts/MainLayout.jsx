import { Outlet } from "react-router-dom";
import { Header, Navbar } from "../components";

function MainLayout() {
  return (
    <>
      <Header />
      <Navbar />
      <Outlet />
      <footer>
        <p>&copy; 2026 Varianta Storefront. All rights reserved.</p>
      </footer>
    </>
  );
}

export default MainLayout;
