import { RequestHandler, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import { AuthRequest } from "../types/auth.types";
import User from "../models/User";
import AppError from "../utils/AppError";

export const getProfile: RequestHandler = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const email = req.user?.email;

    if (!email) {
      return next(new AppError("Unauthorized", 401));
    }

    const user = await User.findOne({ email }).select(
      "-password -refreshTokenHash"
    );

    if (!user) {
      return next(new AppError("User Not Found", 404));
    }

    res.status(200).json({
      success: true,
      message: "User found",
      data: user
    });
  }
);

export const editProfile: RequestHandler = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { fullName } = req.body;
    const email = req.user?.email;

    if (!email) {
      return next(new AppError("Unauthorized", 401));
    }

    const user = await User.findOne({ email }).select(
      "-password -refreshTokenHash"
    );

    if (!user) {
      return next(new AppError("User Not Found", 404));
    }

    let updateUser = null;

    if (user) {
      updateUser = await User.findByIdAndUpdate(
        user._id,
        { fullName },
        {
          new: true,
          runValidators: true
        }
      );
    }

    res.status(200).json({
      success: true,
      message: "User found",
      data: updateUser
    });
  }
);
