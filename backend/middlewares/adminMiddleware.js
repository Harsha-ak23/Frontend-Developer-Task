const adminMiddleware = (req, res, next) => {
  const userType = req.user.userType;
  if (userType === "admin") {
    next();
  } else {
    return res
      .status(403)
      .json({ success: false, message: "Un-authorised access" });
  }
};

export default adminMiddleware;
