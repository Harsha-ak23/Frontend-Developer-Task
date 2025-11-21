import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import { router as authRouter } from "./routes/auth.route.js";
import { router as userRouter } from "./routes/user.route.js";
import { router as adminRouter } from "./routes/admin.route.js";
import { router as postRouter } from "./routes/post.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// user API
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/post", postRouter);

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "This is a test route" });
});

app.listen(PORT, () => {
  connectDB();
  console.log(`App is running at port ${PORT}`);
});
