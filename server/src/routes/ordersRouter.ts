import express from "express";
import { createOrder } from "../controllers/ordersController.js";
import { optionalAuthenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/api/orders", optionalAuthenticate, createOrder);

export default router;
