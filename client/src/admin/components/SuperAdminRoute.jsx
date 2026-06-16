import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const SuperAdminRoute = ({ children }) => {
  const { auth } = useAuth();

  if (!auth || auth.user.role !== "SUPER_ADMIN") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
};

export default SuperAdminRoute;
