import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../stores/auth.store";

const GuestRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <Navigate to="/rooms" replace /> : <Outlet />;
};

export default GuestRoute;
