import express from "express";
import {
  register,
  login,
  logout,
  getMe,
} from "../controllers/authController.js";
import { authenticate, authorizeAdmin } from "../middleware/authMiddleware.js";
import {
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
} from "../controllers/productsController.js";
const router = express.Router();

router.post("/api/auth/register", register);
router.post("/api/auth/login", login);
router.get("/api/auth/me", authenticate, getMe);
router.post("/api/auth/logout", logout);

// Admin routes for products
router.get(
  "/api/admin/products",
  authenticate,
  authorizeAdmin,
  getAdminProducts,
);
router.post(
  "/api/admin/products",
  authenticate,
  authorizeAdmin,
  createAdminProduct,
);
router.put(
  "/api/admin/products/:id",
  authenticate,
  authorizeAdmin,
  updateAdminProduct,
);
router.delete(
  "/api/admin/products/:id",
  authenticate,
  authorizeAdmin,
  deleteAdminProduct,
);

export default router;
