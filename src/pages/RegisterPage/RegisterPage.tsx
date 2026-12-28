import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Заповни всі поля");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Не вдалося зареєструватися");
      }

      alert("Реєстрація успішна! Тепер увійдіть у свій акаунт.");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error ? error.message : "Сталася невідома помилка",
      );
    }
  };

  return (
    <div>
      <h1>Реєстрація</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister();
        }}
      >
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label>
          Пароль:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit">Зареєструватися</button>
      </form>
      <p>
        Уже маєте акаунт? <Link to="/login">Увійти</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
