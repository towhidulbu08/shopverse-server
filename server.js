const express = require("express");
const cors = require("cors");

const cookieParser = require("cookie-parser");
const connectDb = require("./config/db");

const authRouter=require('./routes/auth/auth-routes')

require("dotenv").config();

//database connection

connectDb()

//configure express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({

  origin:"http://localhost:5173/", // Allow requests from this origin
  methods: ["GET", "POST", "PUT", "DELETE"], // Allow these HTTP methods,
  allowedHeaders:["Content-Type","Authorization","Cache-Control","Expires","Pragma"], // Allow these headers
  credentials:true // Allow cookies to be sent with requests
})); // Enable CORS for all routes      
app.use(express.json()); // Parse JSON request bodies
app.use(cookieParser()); // Parse cookies

//-------------------------

// Routes
app.use('/api/auth',authRouter)



//------------------------



// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
