import mongoose, { Schema } from "mongoose";
import { IMessage } from "../types/chat.types";

const MessageSchema = new mongoose.Schema<IMessage>(
  {
    chatId: {
      type: Schema.Types.ObjectId,
      ref: "Chat",
      required: true
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    content: {
      type: String,
      required: true,
      trim: true
    },
    messageType: {
      type: String,
      enum: ["file", "image", "text"],
      default: "text"
    },
    readBy: [
      {
        type: Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  {
    timestamps: true
  }
);

MessageSchema.index({
  chatId: 1,
  createdAt: -1,
  _id: -1
});

const Message = mongoose.model("Message", MessageSchema);

export default Message;
