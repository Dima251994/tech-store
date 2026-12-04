import {
  registerUser,
  loginUser,
  getUserById,
} from "../services/authService.js";
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/jwt.js";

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

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return next(new AppError(400, "Email and password are required"));
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = await loginUser(cleanEmail, password);

    const token = generateToken(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });

    res.status(200).json({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    return next(error);
  }
};

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return next(new AppError(401, "Authentication required"));
    }

    const user = await getUserById(userId);

    if (!user) {
      return next(new AppError(404, "User not found"));
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    return next(error);
  }
};
