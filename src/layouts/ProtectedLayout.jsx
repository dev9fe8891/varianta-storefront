import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { PageLoader } from "../components";

function ProtectedLayout() {
  const authStatus = useSelector((state) => state.user.authStatus);

  if (authStatus === "idle" || authStatus === "loading") {
    return <PageLoader />;
  }

  if (authStatus === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (authStatus === "error") {
    return <div>Unable to verify authentication.</div>;
  }

  return <Outlet />;
}

export default ProtectedLayout;
