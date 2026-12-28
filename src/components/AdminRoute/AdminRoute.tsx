import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AdminRoute must be used within AuthProvider");
  }

  const { isLoading, user } = auth;

  if (isLoading) {
    return <div>Перевірка авторизації...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
