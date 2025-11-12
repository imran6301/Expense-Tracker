const jwt = require('jsonwebtoken');
const User = require("../models/User");
exports.Protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("Auth header:", authHeader);
  
  let token = authHeader?.split(" ")[1];
  console.log("Extracted token:", token);
  console.log("Token length:", token?.length);
  console.log("Token parts:", token?.split('.').length); // Should be 3
  
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (error) {
    console.error("JWT verification failed:", error.message);
    console.error("Full error:", error);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};