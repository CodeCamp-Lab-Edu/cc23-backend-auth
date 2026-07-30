import jwt from "jsonwebtoken";

export function generateToken(userId) {
  //สร้าง token
  const token = jwt.sign({ userId }, process.env.JWT_SECERT_KEY, {
    algorithm: "HS256",
    expiresIn: "1h",
  });

  return token;
}

export function verifyToken(token) {
  const payload = jwt.verify(token, process.env.JWT_SECERT_KEY, {
    algorithms: ["HS256"],
  });
  return payload;
}
