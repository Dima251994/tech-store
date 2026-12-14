import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";
import "./AccountPage.css";

interface OrderItem {
  productId: number;
  name: string;
  image: string;
  quantity: number;
  price: string;
}

interface Order {
  id: number;
  createdAt: string;
  total: string;
  paymentMethod: "cod" | "online";
  items: OrderItem[];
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
              <ul>
                {order.items.map((item) => (
                  <li key={`${order.id}-${item.productId}`}>
                    <span>{item.name}</span>
                    <img
                      src={item.image}
                      alt={item.name}
                      width={56}
                      height={56}
                    />
                    <span>
                      {" "}
                      — {item.quantity} шт. ×{" "}
                      {Number(item.price).toLocaleString("uk-UA")} грн
                      <p>
                        Сума за товар (
                        {(Number(item.price) * item.quantity).toLocaleString(
                          "uk-UA",
                        )}{" "}
                        грн )
                      </p>
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// return (
//   <div className="profile-container">
//     <header className="profile-header">
//       <h1 className="profile-title">Особистий кабінет</h1>
//       <p className="profile-email">Ваш email: {auth.user.email}</p>
//     </header>

//     <h2 className="orders-heading">Мої замовлення</h2>

//     {orders.length === 0 ? (
//       <p className="orders-empty">У вас поки немає замовлень</p>
//     ) : (
//       <ul className="orders-list">
//         {orders.map((order) => (
//           <li key={order.id} className="order-card">
//             <div className="order-header">
//               <p className="order-id">Замовлення #{order.id}</p>
//               <p className="order-date">
//                 {new Date(order.createdAt).toLocaleDateString("uk-UA")}
//               </p>
//             </div>

//             <div className="order-meta">
//               <p>
//                 <span>Сума замовлення:</span>{" "}
//                 <strong>
//                   {Number(order.total).toLocaleString("uk-UA")} грн
//                 </strong>
//               </p>
//               <p>
//                 <span>Спосіб оплати:</span> {paymentLabels[order.paymentMethod]}
//               </p>
//             </div>

//             <ul className="order-items">
//               {order.items.map((item) => (
//                 <li
//                   key={`${order.id}-${item.productId}`}
//                   className="order-item"
//                 >
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     width={56}
//                     height={56}
//                     className="order-item-img"
//                   />
//                   <div className="order-item-info">
//                     <span className="order-item-name">{item.name}</span>
//                     <span className="order-item-price">
//                       {item.quantity} шт. ×{" "}
//                       {Number(item.price).toLocaleString("uk-UA")} грн
//                     </span>
//                   </div>
//                   <span className="order-item-total">
//                     {(Number(item.price) * item.quantity).toLocaleString(
//                       "uk-UA",
//                     )}{" "}
//                     грн
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </li>
//         ))}
//       </ul>
//     )}
//   </div>
// );

export default AccountPage;
