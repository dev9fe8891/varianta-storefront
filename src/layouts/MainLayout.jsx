import { Outlet, useNavigation } from "react-router-dom";
import { Header, Navbar, PageLoader } from "../components";

function MainLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <>
      <Header />
      <Navbar />
      {isLoading && <PageLoader />}
      <Outlet />
      <footer>
        <p>&copy; 2026 Varianta Storefront. All rights reserved.</p>
      </footer>
    </>
  );
}

export default MainLayout;
