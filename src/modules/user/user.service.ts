import bcrypt from "bcrypt";
import { pool } from "../../config/db.js";

const createUserInDB = async (payload: Record<string, unknown>) => {
  const { name, role, email, password, age, phone, address } = payload;

  const finalRole =
    typeof role === "string" && role.trim() ? role.trim() : "user";
  const hashedPass = await bcrypt.hash(password as string, 10);

  const result = await pool.query(
    `
    INSERT INTO users (name, role, email, password, age, phone, address)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id, name, role, email, age, phone, address, created_at, updated_at
    `,
    [
      name,
      finalRole,
      email,
      hashedPass,
      age ?? null,
      phone ?? null,
      address ?? null,
    ],
  );

  return result;
};

export const userService = {
  createUserInDB,
};
