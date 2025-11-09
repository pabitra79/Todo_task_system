import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../helper/jwt.helper";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided."
      });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid token"
      });
    }

    (req as any).user = decoded;
    next();

  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: "Token verification failed",
      error: error.message
    });
  }
};