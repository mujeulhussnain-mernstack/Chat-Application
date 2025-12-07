import mongoose from "mongoose";
const userShcema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    gender: { type: String, enum: ["male", "female"], required: true },
    profilePhoto: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userShcema);
