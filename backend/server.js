import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import passwordRoutes from "./routes/passwordRoutes.js";

dotenv.config({ path: ".env" });

await mongoose.connect(process.env.MONGO_URI?.trim());

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/passwords", passwordRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
