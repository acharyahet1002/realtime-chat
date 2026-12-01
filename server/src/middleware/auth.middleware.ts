import { RequestHandler } from "express";
import AppError from "../utils/AppError";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../types/auth.types";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET ?? "";

export const authenticationMiddleware: RequestHandler = (req, res, next) => {
  const authReq = req as AuthRequest;

  const authHeader = authReq.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("No token provided", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, ACCESS_SECRET);

    if (typeof decoded === "string" || !decoded.sub) {
      return next(new AppError("Invalid token", 401));
    }

    authReq.user = {
      email: decoded.sub
    };

    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
};
