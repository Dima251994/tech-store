import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";
import "./CartPage.css";

function CartPage() {
  const [cart, , , removeFromCart, increaseQuantity, decreaseQuantity] =
    useCart();

  const totalPrice = cart.reduce((sum, item) => {
    return sum + item.product.price * item.quantity;
  }, 0);

  return (
    <main className="cart-page">
      <h1>Кошик</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Ваш кошик порожній</p>
          <Link to="/" className="continue-shopping">
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.product.id} className="cart-item">
              <div className="cart-item-info">
                <h3>{item.product.name}</h3>
                <p>
                  Ціна за одиницю: {item.product.price.toLocaleString("uk-UA")}{" "}
                  грн
                </p>
                <p>
                  Загальна ціна:{" "}
                  {(item.product.price * item.quantity).toLocaleString("uk-UA")}{" "}
                  грн
                </p>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(item.product.id)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    disabled={item.quantity >= item.product.stockQuantity}
                    onClick={() => increaseQuantity(item.product.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeFromCart(item.product.id)}
                >
                  Видалити
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-summary">
        <p>
          Загальна сума замовлення:{" "}
          <strong>{totalPrice.toLocaleString("uk-UA")} грн</strong>
        </p>

        {cart.length > 0 && (
          <Link to="/checkout" className="checkout-button">
            Оформити замовлення
          </Link>
        )}
      </div>
    </main>
  );
}

export default CartPage;
