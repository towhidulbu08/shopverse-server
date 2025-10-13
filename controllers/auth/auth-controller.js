const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

// register

const registerUser = async (req, res) => {
  const { userName, email, password } = req.body;
  console.log("req.body", req.body);

  try {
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

    res.status(500).json({ message: "Some Error Occurred", success: false });
  }
};

// login

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Some Error Occurred", success: false });
  }
};

//logout

//auth-middlreware

module.exports = { registerUser };
