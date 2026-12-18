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

export default router;
