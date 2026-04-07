// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./db');
const cors = require('cors');

dotenv.config(); //============ Load .env first =========
connectDB(); // Connect to MongoDB
const dns= require ('dns')
const { log } =require ('console')
dns.setServers(['8.8.8.8', '8.8.4.4'])


const app = express();

//========= Middleware to parse JSON =================
app.use(express.json());
app.use(cors()); // allow all origins (dev me safe, production me avoid)


//=============== Mount routes ===============
const authRoutes = require("./routes/authRoutes.js");
const todoRoutes = require("./routes/todoRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/todo", todoRoutes);
app.use("/api/users", userRoutes);

// ===========Test route =============
app.get('/', (req, res) => {
  res.send('Server is running ');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
