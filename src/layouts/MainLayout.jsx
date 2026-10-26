import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <header>
        <h1>Varianta Storefront</h1>
      </header>
      <Outlet />
      <footer>
        <p>&copy; 2026 Varianta Storefront. All rights reserved.</p>
      </footer>
    </>
  );
}

export default MainLayout;
