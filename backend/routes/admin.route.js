import express from "express";
import { getAllUsers } from "../controllers/admin.controller.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";
import authMiddleware from "../middlewares/authMiddleware.js";

export const router = express.Router();

router.get("/users", authMiddleware, adminMiddleware, getAllUsers);
