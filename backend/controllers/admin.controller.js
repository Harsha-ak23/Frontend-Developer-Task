import User from "../models/user.model.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res
      .status(200)
      .json({
        success: true,
        message: "Successfully find all users",
        users,
        totalUsers: users.length,
      });
  } catch (error) {
    console.log("Server Error in Getting all users : ", error.message);
    res.status(500).json({ success: true, message: "Internal Server Error" });
  }
};
