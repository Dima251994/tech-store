import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../Auth.css";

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
    <main className="auth-page">
      <div className="auth-container">
        <h1 className="auth-title">Реєстрація</h1>

        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleRegister();
          }}
        >
          <div className="auth-form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-form-group">
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Зареєструватися</button>
        </form>

        <p className="auth-link">
          Уже маєте акаунт? <Link to="/login">Увійти</Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
