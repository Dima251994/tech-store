import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

interface Order {
  id: number;
  createdAt: string;
  total: string;
  paymentMethod: "cod" | "online";
}

const paymentLabels = {
  cod: "Післяплата",
  online: "Онлайн-оплата",
};

function AccountPage() {
  const auth = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);

  if (!auth) {
    throw new Error("AccountPage must be used within AuthProvider");
  }

  const { isLoading, user } = auth;

  useEffect(() => {
    async function fetchOrders() {
      if (!isLoading && user) {
        try {
          const response = await fetch("http://localhost:5000/api/orders/my", {
            credentials: "include",
          });

          if (!response.ok) {
            throw new Error(
              `Помилка завантаження замовлень: ${response.status}`,
            );
          }

          const data = await response.json();
          setOrders(data);
        } catch (error) {
          console.error("Не вдалося отримати замовлення:", error);
        }
      }
    }

    fetchOrders();
  }, [isLoading, user]);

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

      <h2>Мої замовлення</h2>

      {orders.length === 0 ? (
        <p>У вас поки немає замовлень</p>
      ) : (
        <ul>
          {orders.map((order) => (
            <li key={order.id}>
              <p>Замовлення #{order.id}</p>{" "}
              <p>
                Дата замовлення-{" "}
                {new Date(order.createdAt).toLocaleDateString("uk-UA")}
              </p>
              <p>
                Сума замовлення- {Number(order.total).toLocaleString("uk-UA")}{" "}
                грн
              </p>
              <p>Спосіб оплати- {paymentLabels[order.paymentMethod]}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AccountPage;
