import mongoose from "mongoose";

const passwordSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    site: { type: String, required: true },
    username: { type: String, required: true },
    password: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

export const Password = mongoose.model("Password", passwordSchema, "passwords");
