import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { User, IUser } from "../models/User";
import mongoose from "mongoose";

export interface AuthRequest extends Request {
  user?: IUser;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded: any = verifyToken(token);
      
      const user = await User.findById(decoded.id).select("-passwordHash");
      if (!user) {
        res.status(401).json({ message: "Not authorized, user not found" });
        return;
      }
      
      req.user = user;
      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token failed" });
      return;
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
    return;
  }
};

export const adminMode = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Not authorized as an admin" });
  }
};
