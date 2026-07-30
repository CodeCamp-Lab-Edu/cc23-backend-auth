import createError from "http-errors";
import {
  createUser,
  findUserByEmail,
  verifyUser,
  findUserById,
} from "../services/auth.service.js";
import { generateToken } from "../utils/jwt.js";

export async function register(req, res) {
  const { email, password } = req.body;

  //เช็ค email ซ้ำ
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw createError(409, "Email is already registered");
  }

  const user = await createUser(email, password);
  res.status(201).json({
    id: user.id,
    email: user.email,
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await verifyUser(email, password);
  // เช็คว่า มี user คนนี้ไหม
  if (!user) {
    throw createError(401, "Invalid credentails");
  }

  //สร้าง token คืนกลับไปให้
  const accessToken = generateToken(user.id);

  res.json({ accessToken });
}

export async function me(req, res) {
  const userId = req.userId;
  const user = await findUserById(userId);
  res.json({ id: user.id, email: user.email, role: user.role });
}
