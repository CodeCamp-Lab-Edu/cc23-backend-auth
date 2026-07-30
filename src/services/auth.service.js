import prisma from "../lib/prisma.js";
import argon2 from "argon2";

export async function createUser(email, password) {
  const hash = await argon2.hash(password);
  const result = await prisma.user.create({
    data: {
      email,
      password: hash,
    },
  });

  return result;
}

export async function findUserByEmail(email) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  return user;
}

export async function verifyUser(email, password) {
  const user = await findUserByEmail(email);
  if (!user) return null;

  const isMatch = await argon2.verify(user.password, password);
  return isMatch ? user : null;
}

export async function findUserById(id) {
  const user = await prisma.user.findUnique({ where: { id } });
  return user
}
