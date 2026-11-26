import { registerUser } from "../services/authService.js";
import { AppError } from "../utils/AppError.js";

import type { Request, Response, NextFunction } from "express";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password
    ) {
      return next(new AppError(400, "Email and password are required"));
    }

    const cleanEmail = email.trim().toLowerCase();

    const createdUser = await registerUser(cleanEmail, password);

    if (!createdUser) {
      throw new AppError(500, "Failed to create user");
    }

    res.status(201).json({
      id: createdUser.id,
      email: createdUser.email,
      created_at: createdUser.created_at,
    });
  } catch (error) {
    return next(error);
  }
};
