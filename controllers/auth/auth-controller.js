const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");
require("dotenv").config();

// register

const registerUser = async (req, res) => {
  const { userName, email, password } = req.body;
  console.log("req.body", req.body);

  try {
    const checkUser = await User.findOne({ email });

    if (checkUser) {
      return res.json({ message: "User already exists", success: false });
    }
    const hashPassword = await bcrypt.hash(password, 12);
    const newUser = new User({
      userName,
      email,
      password: hashPassword,
    });

    await newUser.save();

    // ✅ Send response
    res.status(201).json({
      message: "User registered successfully",
      success: true,
      user: {
        id: newUser._id,
        userName: newUser.userName,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.log(error);

    // Duplicate key error হলে MongoDB 11000 code দেয়
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(409).json({
        message: `${field} already exists`,
        success: false,
      });
    }

    // 🧠 Handle validation or other runtime errors
    res.status(500).json({
      success: false,
      message: error.message || "Something went wrong on the server",
    });
  }
};

// login

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    console.log("user", user);

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid credentials", success: false });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "60m" }
    );
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
      })
      .status(200)
      .json({
        success: true,
        message: "SuccessFully Logged In",
        user: {
          email: user.email,
          role: user.role,
          id: user._id,
        },
      });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Some Error Occurred", success: false });
  }
};

//logout

const logoutUser = (req, res) => {
  res
    .clearCookie("token")
    .json({ message: "Logged Out Successfully", success: true });
};

//auth-middlreware

const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  console.log("token", token);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized User!",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("decoded", decoded);

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  }
};

module.exports = { registerUser, loginUser, logoutUser,authMiddleware };
