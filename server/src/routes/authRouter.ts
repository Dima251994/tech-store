import express from "express";
import { register, login } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/api/auth/register", register);
router.post("/api/auth/login", login);
router.get("/api/auth/me", authenticate, (req, res) => {
  res.status(200).json({
    user: req.user,
  });
});

export default router;
