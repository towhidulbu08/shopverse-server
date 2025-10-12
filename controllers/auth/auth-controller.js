const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

// register

const registerUser = async (req, res) => {
  const { userName, email, password } = req.body;
  console.log("req.body", req.body);

  try {

     const hashPassword=await bcrypt.hash(password,12)
     const newUser=new User({
      userName,email,password:hashPassword
     })

     await newUser.save()
  } catch (error) {
    console.log(error);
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


module.exports={registerUser}
