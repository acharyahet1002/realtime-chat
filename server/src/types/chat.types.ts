import { Types } from "mongoose";

export interface IChat {
  type: "direct" | "group";
  participants: Types.ObjectId[];
  createdBy: Types.ObjectId;
  lastMessage?: Types.ObjectId | null;
  lastMessageAt?: Date | null;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMessage {
  chatId: Types.ObjectId;
  sender: Types.ObjectId;
  content: string;
  messageType: "text" | "image" | "file";
  readBy: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}
