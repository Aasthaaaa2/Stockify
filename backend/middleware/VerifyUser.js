const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");

module.exports.verifyUser = async (req, res, next) => {

  try {

    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Login required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "Invalid user" });
    }

    req.user = user; // 👈 VERY IMPORTANT

    next();

  } catch (err) {
    console.log(err);
    res.status(401).json({ message: "Invalid token" });
  }
};
