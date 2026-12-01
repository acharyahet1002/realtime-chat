import { RequestHandler, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import { AuthRequest } from "../types/auth.types";
import User from "../models/User";
import AppError from "../utils/AppError";

export const getUsers: RequestHandler = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const email = req.user?.email;

    if (!email) {
      return next(new AppError("Unauthorized", 401));
    }

    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const filter: Record<string, object> = {
      email: { $ne: email }
    };

    // Apply search only when a search term is provided
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ];
    }

    const users = await User.find(filter).select("-password -refreshTokenHash");

    res.status(200).json({
      success: true,
      message: users.length ? "Users found" : "No users found",
      count: users.length,
      users
    });
  }
);
