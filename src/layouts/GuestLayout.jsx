import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { PageLoader } from "../components";

function GuestLayout() {
  const authStatus = useSelector((state) => state.user.authStatus);

  if (authStatus === "idle" || authStatus === "loading") {
    return <PageLoader />;
  }

  if (authStatus === "authenticated") {
    return <Navigate to="/" replace />;
  }

  if (authStatus === "error") {
    return <div>Unable to verify authentication.</div>;
  }

  return <Outlet />;
}

export default GuestLayout;
