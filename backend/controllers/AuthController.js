const User = require("../models/UserModel");
const { createSecretToken } = require("../utils/SecretToken");
const bcrypt = require("bcryptjs");
const FundModel = require("../schemas/FundSchema");

module.exports.Signup = async (req, res, next) => {
  try {
    const { email, password, username, createdAt } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }
    const user = await User.create({ email, password, username, createdAt });

    //create funds for the user 
    await FundModel.create({
      userId:user._id,
      availableMargin:10000,
      usedMargin:0,
      availableCash:10000,
      openingBalance:10000,
    });

    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,        // localhost
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    res
      .status(201)
      .json({ message: "User signed in successfully", success: true, user });
    return;
  } catch (error) {
    console.error(error);
  }
};

module.exports.Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if(!email || !password ){
      return res.json({message:'All fields are required'})
    }
    const user = await User.findOne({ email });
    if(!user){
      return res.json({
        success: false,
        message: "Incorrect password or email"
    });
    }
    const auth = await bcrypt.compare(password,user.password)
    if (!auth) {
      return res.json({
        success: false,
        message: "Incorrect password or email"
    }); 
    }
     const token = createSecretToken(user._id);
     res.cookie("token", token, {
      httpOnly: true,
      secure: false,     
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
     res.status(201).json({ message: "User logged in successfully", success: true });
     return;
  } catch (error) {
    console.error(error);
  }
};

module.exports.Logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false, 
  });

  res.json({ success: true, message: "Logged out successfully" });
};
