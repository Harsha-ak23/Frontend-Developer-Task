import User from "../models/user.model.js";

export let tokenBlacklist = [];

export const getUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User Id not found" });
    }
    const userDetails = await User.findById(userId).select({ password: 0 });
    res.status(200).json({
      success: true,
      message: "User Details find successfully",
      userDetails,
    });
  } catch (error) {
    console.log("Server error in Get User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const updateUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    const newUserDetails = req.body;
    const updatedUser = await User.findByIdAndUpdate(userId, newUserDetails, {
      new: true,
      runValidators: true,
    }).select({ password: 0 });
    res.status(201).json({
      success: true,
      message: "User Details updated successfully",
      updatedUser,
    });
  } catch (error) {
    console.log("Server error in Get User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    const isUserExist = await User.findById(userId);
    if (!isUserExist) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const deletedUser = await User.findByIdAndDelete(userId).select({
      password: 0,
    });
    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
      deletedUser,
    });
  } catch (error) {
    console.log("Server error in Get User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const logoutController = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res
        .status(400)
        .json({ success: false, message: "No token found" });
    }

    const token = authHeader.split(" ")[1];
    tokenBlacklist.push(token);

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while logging out",
    });
  }
};
