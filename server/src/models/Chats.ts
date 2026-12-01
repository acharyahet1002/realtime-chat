import mongoose, { Schema } from "mongoose";
import { IChat } from "../types/chat.types";

const ChatSchema = new mongoose.Schema<IChat>(
  {
    type: {
      type: String,
      enum: ["direct", "group"],
      required: true,
      default: "direct"
    },
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
      }
    ],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: "Message",
      default: null
    },
    lastMessageAt: {
      type: Date,
      default: null
    },
    name: {
      type: String,
      trim: true,
      required: function (this: mongoose.HydratedDocument<IChat>) {
        return this.type === "group";
      }
    }
  },
  {
    timestamps: true
  }
);

ChatSchema.index({ participants: 1, lastMessageAt: -1 });

// Retrieve conversations by type
ChatSchema.index({ type: 1 });

const Chat = mongoose.model("Chat", ChatSchema);

export default Chat;
