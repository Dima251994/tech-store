import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

function AccountPage() {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AccountPage must be used within AuthProvider");
  }

  if (auth.isLoading) {
    return <div>Перевірка авторизації...</div>;
  }

  if (!auth.user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div>
      <h1>Особистий кабінет</h1>
      <p>Ваш email: {auth.user.email}</p>
    </div>
  );
}

export default AccountPage;
