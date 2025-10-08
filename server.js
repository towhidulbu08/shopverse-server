const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

require("dotenv").config();

//create a database connection

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
