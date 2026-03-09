import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwtkey_change_in_production";

export const generateToken = (userId: mongoose.Types.ObjectId, role: string) => {
  return jwt.sign({ id: userId, role }, JWT_SECRET, {
    expiresIn: "30d",
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
};
