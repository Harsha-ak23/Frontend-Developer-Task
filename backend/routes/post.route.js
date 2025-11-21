import express from "express";
import {
  createPostController,
  deletePostController,
  getAllPostController,
  getPostByIdController,
  updatePostController,
} from "../controllers/post.controller.js";
import authMiddleware from "../middlewares/authMiddleware.js";

export const router = express.Router();

router.post("/create", authMiddleware, createPostController);
router.get("/get/:id", authMiddleware, getPostByIdController);
router.get("/getAll", authMiddleware, getAllPostController);
router.patch("/update", authMiddleware, updatePostController);
router.delete("/delete", authMiddleware, deletePostController);
