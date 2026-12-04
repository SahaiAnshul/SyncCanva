import jwt from "jsonwebtoken";

const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("JWT_SECRET environment variable is required in production");
    }
    return "dev-secret-change-in-production";
  }
  return secret;
};

// Access tokens are deliberately short-lived. Persistent sessions use an opaque,
// rotating refresh token stored in an HTTP-only cookie.
export const createToken = (userId) => jwt.sign({ id: userId }, getSecret(), { expiresIn: "15m" });
export const verifyToken = (token) => jwt.verify(token, getSecret());
