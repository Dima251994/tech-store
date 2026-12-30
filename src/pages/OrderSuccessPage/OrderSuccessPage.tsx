import { useLocation } from "react-router-dom";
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
    <main className="order-success">
      <section className="success-header">
        <div className="success-icon">✓</div>
        <h1>Замовлення успішно оформлено!</h1>
        <p>Дякуємо за ваше замовлення, {order.customer.fullName}!</p>
      </section>

      <section className="order-customer">
        <h2>Інформація про замовлення</h2>
        <p>
          <strong>Номер телефону:</strong> {order.customer.phone}
        </p>
        <p>
          <strong>Місто:</strong> {order.customer.city}
        </p>
        <p>
          <strong>Адреса доставки:</strong> {order.customer.address}
        </p>
        <p>
          <strong>Спосіб оплати:</strong>{" "}
          {order.customer.paymentMethod === "cod"
            ? "Оплата при отриманні"
            : "Онлайн-оплата"}
        </p>
        <p>
          <strong>Дата замовлення:</strong>{" "}
          {new Date(order.createdAt).toLocaleString("uk-UA")}
        </p>
      </section>

      <section className="order-products">
        <h2>Ваше замовлення</h2>

        {order.items.map((item: OrderItem) => (
          <div className="order-item" key={item.productId}>
            <div>
              <h3>{item.name}</h3>
              <p>Ціна за одиницю: {item.price.toLocaleString("uk-UA")} грн</p>
              <p>Кількість: {item.quantity}</p>
            </div>

            <strong>
              {(item.price * item.quantity).toLocaleString("uk-UA")} грн
            </strong>
          </div>
        ))}

        <div className="order-total">
          <span>Загальна сума</span>
          <strong>{order.total.toLocaleString("uk-UA")} грн</strong>
        </div>
      </section>
    </main>
  );
}

export default OrderSuccessPage;
