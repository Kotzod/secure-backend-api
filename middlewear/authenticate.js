import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(400).json({ error: "malformet auth header" });
  }

  const token = authHeader.substring(7); // // after 'Bearer '

  jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(401).json({ error: "token expired or invalid" });
    }

    // // Everything ok -> let's proceed of handling the request
    // // Add user info for the request
    req.user = decodedUser;
    next();
  });
};
