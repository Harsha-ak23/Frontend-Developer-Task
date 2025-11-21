import express from "express";
import {
  signupController,
  loginController,
} from "../controllers/authUser.controller.js";

export const router = express.Router();

router.post("/signup", signupController);
router.post("/login", loginController);
