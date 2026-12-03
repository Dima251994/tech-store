import { pool } from "../config/database.js";
import bcrypt from "bcrypt";
import { AppError } from "../utils/AppError.js";

export interface User {
  id: number;
  email: string;
  password_hash: string;
  role: "user" | "admin";
  created_at: Date;
}

export const findUserByEmail = async (email: string) => {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    return null;
  }

  const query = `
    SELECT *
    FROM users
    WHERE email = $1
    LIMIT 1
  `;

  const result = await pool.query<User>(query, [normalizedEmail]);

  return result.rows[0] ?? null;
};

export const findUserById = async (id: number) => {
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  const query = `
    SELECT *
    FROM users
    WHERE id = $1
    LIMIT 1
  `;

  const result = await pool.query<User>(query, [id]);

  return result.rows[0] ?? null;
};

export interface CreatedUser {
  id: number;
  email: string;
  created_at: Date;
}

export const createUser = async (email: string, password_hash: string) => {
  const normalizedEmail = email.trim().toLowerCase();

  const query = `
    INSERT INTO users (email, password_hash)
    VALUES ($1, $2)
    RETURNING id, email, created_at
  `;

  const result = await pool.query<CreatedUser>(query, [
    normalizedEmail,
    password_hash,
  ]);

  return result.rows[0] ?? null;
};

export const registerUser = async (email: string, password: string) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await findUserByEmail(normalizedEmail);
  if (existingUser) {
    throw new AppError(409, "User with this email already exists");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const createdUser = await createUser(normalizedEmail, passwordHash);

  return createdUser;
};

export interface SafeUser {
  id: number;
  email: string;
  role: "user" | "admin";
}

export const loginUser = async (
  email: string,
  password: string,
): Promise<SafeUser> => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await findUserByEmail(normalizedEmail);
  if (!existingUser) {
    throw new AppError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    existingUser.password_hash,
  );

  if (!isPasswordValid) {
    throw new AppError(401, "Invalid email or password");
  }

  return {
    id: existingUser.id,
    email: existingUser.email,
    role: existingUser.role,
  };
};

export const getUserById = async (id: number): Promise<SafeUser | null> => {
  const existingUser = await findUserById(id);

  if (!existingUser) {
    return null;
  }

  return {
    id: existingUser.id,
    email: existingUser.email,
    role: existingUser.role,
  };
};
