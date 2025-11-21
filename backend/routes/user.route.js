import express from "express";
import {
  deleteUserController,
  getUserController,
  updateUserController,
  logoutController,
} from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/authMiddleware.js";

export const router = express.Router();

router.post("/logout", authMiddleware, logoutController);

router.get("/getUser", authMiddleware, getUserController);

router.put("/update", authMiddleware, updateUserController);

router.delete("/delete", authMiddleware, deleteUserController);
