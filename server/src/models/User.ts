import mongoose from "mongoose";
import { IUser } from "../types/profile.types";

const UserSchema = new mongoose.Schema<IUser>(
  {
    fullName: {
      type: String,
      trim: true,
      maxLength: 50
    },
    email: {
      type: String,
      trim: true,
      unique: true,
      required: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true,
      trim: true,
      select: false
    },
    refreshTokenHash: {
      type: String,
      select: false
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", UserSchema);

export default User;
