import { useLocation } from "react-router-dom";
// import type { CartItem } from "../../context/CartContext";
import "./OrderSuccessPage.css";

type OrderItem = {
  productId: number;
  name: string;
  quantity: number;
  price: number;
};

function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <p>Дані замовлення не знайдено.</p>;
  }

  return (
    <div className="order-success">
      <h1>Замовлення успішно оформлено!</h1>
      <p>Дякуємо за ваше замовлення, {order.customer.fullName}!</p>
      <p>Номер телефону: {order.customer.phone}</p>
      <p>Місто: {order.customer.city}</p>
      <p>Адреса доставки: {order.customer.address}</p>
      <p>
        Спосіб оплати:{" "}
        {order.customer.paymentMethod === "cod"
          ? "Оплата при отриманні"
          : "Онлайн-оплата"}
      </p>
      <p>Дата замовлення: {new Date(order.createdAt).toLocaleString()}</p>
      <p>Ваше замовлення</p>
      {order.items.map((item: OrderItem) => (
        <div className="order-item" key={item.productId}>
          <p>Назва продукту: {item.name}</p>
          <p>Ціна за одиницю: {item.price.toLocaleString("uk-UA")} грн</p>
          <p>Кількість: {item.quantity}</p>
          <p>
            Сума: {(item.price * item.quantity).toLocaleString("uk-UA")} грн
          </p>
        </div>
      ))}
      <p>Загальна сума: {order.total.toLocaleString("uk-UA")} грн</p>
    </div>
  );
}

export default OrderSuccessPage;
