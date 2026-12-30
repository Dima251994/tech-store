import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";
import type { CartItem } from "../../types/cart";
import "./Header.css";

import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Header() {
  const [cart] = useCart();

  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("Header must be used within AuthProvider");
  }

  const totalQuantity = cart.reduce(
    (total: number, item: CartItem) => total + item.quantity,
    0,
  );

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Не вдалося вийти з акаунта");
      }

      auth.setUser(null);
    } catch (error) {
      console.error("Помилка виходу:", error);
    }
  };

  return (
    <header className="header">
      <h1>TechStore</h1>
      <Link to="/" className="nav-link">
        Каталог
      </Link>
      <Link to="/cart" className="nav-link">
        &#128722; Кошик {totalQuantity}
      </Link>
      {auth.isLoading ? null : auth.user ? (
        <>
          <Link to="/account" className="nav-link">
            {auth.user.email}
          </Link>
          <button onClick={handleLogout}>Вийти</button>
        </>
      ) : (
        <Link to="/login" className="nav-link">
          Увійти
        </Link>
      )}
    </header>
  );
}

export default Header;
