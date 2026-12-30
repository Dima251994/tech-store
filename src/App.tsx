import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import CatalogPage from "./pages/CatalogPage/CatalogPage";
import ProductPage from "./pages/ProductPage/ProductPage";
import CartPage from "./pages/CartPage/CartPage";
import CheckoutPage from "./pages/CheckoutPage/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage/OrderSuccessPage";

import LoginPage from "./pages/Auth/LoginPage/LoginPage";
import AccountPage from "./pages/AccountPage/AccountPage";
import AdminProductsPage from "./pages/AdminProductsPage/AdminProductsPage";
import RegisterPage from "./pages/Auth/RegisterPage/RegisterPage";

import AdminRoute from "./components/AdminRoute/AdminRoute";

import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/account" element={<AccountPage />} />

        <Route element={<AdminRoute />}>
          <Route path="/admin/products" element={<AdminProductsPage />} />
        </Route>

        <Route path="*" element={<p>Сторінку не знайдено</p>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
