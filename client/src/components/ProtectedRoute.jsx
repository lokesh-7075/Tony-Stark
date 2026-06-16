import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const authContext = useAuth();

  // context not ready
  if (!authContext) return null;

  const { auth } = authContext;

  if (!auth?.token) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
