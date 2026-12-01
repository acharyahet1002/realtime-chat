import { RequestHandler, Response, NextFunction } from "express";
import asyncHandler from "../utils/asyncHandler";
import { AuthRequest } from "../types/auth.types";
import AppError from "../utils/AppError";
import Chat from "../models/Chats";
import User from "../models/User";
import Message from "../models/Message";
import mongoose from "mongoose";

export const getChats: RequestHandler = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const email = req.user?.email;

    if (!email) {
      return next(new AppError("Unauthorized", 401));
    }

    const user = await User.findOne({ email }).select("_id");

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    const chats = await Chat.find({
      participants: { $in: [user._id] }
    })
      .populate("participants", "name email")
      .populate("lastMessage")
      .sort({ lastMessageAt: -1 });

    res.status(200).json({
      success: true,
      message: chats.length ? "Users found" : "No users found",
      count: chats.length,
      chats
    });
  }
);

export const getMessages: RequestHandler = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const email = req.user?.email;

    if (!email) {
      return next(new AppError("Unauthorized", 401));
    }

    const user = await User.findOne({ email });

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    const { chatId } = req.params;

    if (!mongoose.isValidObjectId(chatId)) {
      return next(new AppError("Invalid chat ID", 400));
    }

    const chat = await Chat.findOne({
      _id: chatId,
      participants: user._id
    });

    if (!chat) {
      return next(new AppError("Chat not found", 404));
    }

    //Cursor pagination is left

    const messages = await Message.find({
      chatId: chatId
    })
      .populate("sender", "name email")
      .sort({ createdAt: -1, _id: -1 });

    res.status(200).json({
      success: true,
      message: messages.length ? "Messages found" : "No messages found",
      count: messages.length,
      messages
    });
  }
);
