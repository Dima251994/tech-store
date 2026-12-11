import express from "express";
import { createOrder, getMyOrders } from "../controllers/ordersController.js";
import {
  authenticate,
  optionalAuthenticate,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/api/orders", optionalAuthenticate, createOrder);
router.get("/api/orders/my", authenticate, getMyOrders);

export default router;
