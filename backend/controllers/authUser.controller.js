import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signupController = async (req, res) => {
  try {
    const userData = req.body;
    if (
      !userData.username ||
      !userData.email ||
      !userData.password ||
      !userData.phone
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required field" });
    }
    if (userData.password.length < 5) {
      return res.status(400).json({
        success: false,
        message: "Password length must be greater than 5",
      });
    }
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already registered" });
    }

    const hashPass = await bcrypt.hash(userData.password, 10);
    const newUser = new User({ ...userData, password: hashPass });
    await newUser.save();
    res
      .status(201)
      .json({ success: true, message: "New User Created Successfully" });
  } catch (error) {
    console.log("Server Error in Signup API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const loginController = async (req, res) => {
  try {
    const userData = req.body;
    if (!userData.email || !userData.password) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required field" });
    }
    const isUser = await User.findOne({ email: userData.email });
    if (!isUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found, please Signup" });
    }
    const isPassMatch = await bcrypt.compare(
      userData.password,
      isUser.password
    );
    if (!isPassMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Email or Password incorrect" });
    }
    const token = jwt.sign(
      { id: isUser._id, userType: isUser.userType },
      process.env.JWT_SECRET,
      {
        expiresIn: "3d",
      }
    );
    res
      .status(200)
      .json({ success: true, message: "Login Successfully", token });
  } catch (error) {
    console.log("Server Error in Login API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
