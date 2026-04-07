const User = require("../model/user.model");
const redisClient = require("../config/redis");

const bcrypt = require("bcryptjs"); 

const jwt = require("jsonwebtoken");
require("dotenv").config();
const cloudinary = require("../config/cloudinary");
const SECRET = process.env.SECRET;

const registerUser = async (req, res) => {
  try {

    const { name, email, password } = req.body;
    console.log(req.body);
     console.log("REQ FILE:", req.file); 
     

    if (!name || !email || !password || !req.file) {
      return res.status(400).json({
        message: "All fields including image required"
      });
    }

    const existsUser = await User.findOne({
      $or: [{ name }, { email }]
    });

    if (existsUser) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    const hash = await bcrypt.hash(password, 10);

    //Upload Image
    cloudinary.uploader
      .upload_stream(
        { folder: "mern_users" },
        async (error, result) => {

          if (error) {
            console.log(error);
            return res.status(500).json({
              message: "Image upload failed"
            });
          }

          const newUser = await User.create({

            name,
            email,
            password: hash,
            image: result.secure_url

          });
          await redisClient.del("users");


          res.status(201).json({

            message: "User Registered Successfully",
            user: newUser

          });

        }

      )
      .end(req.file.buffer);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Internal server error"

    });

  }
};


const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(404).json({ message: "User not found" });
    }

    const findUser = await User.findOne({ email });

    if (!findUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, findUser.password);

    if (!match) {
      return res.status(401).json({ message: "User not matched" });
    }

    // ================ UPDATED PAYLOAD =================
    const payload = {
      id: findUser._id,
      name: findUser.name,
      email: findUser.email,
      role: findUser.role || "user",
    };

    const token = jwt.sign(payload, SECRET, { expiresIn: "2h" });

    res.status(200).json({
      message: "User login successfully",
      token,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// LOGOUT
const logoutUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(400).json({
        message: "No Token Provided",
      });
    }

    const token = authHeader.split(" ")[1];

    await redisClient.setEx(token, 3600, "blacklisted");

    res.json({
      message: "Logged out successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};
// Delete a User
// Delete a User along with their todos
const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    // Delete all todos of this user
    const Todo = require("../model/todo.model"); // Import todo model here
    await Todo.deleteMany({ userId: id });

    // Delete the user
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    await redisClient.del("users");

    res.status(200).json({ 
      message: "User and their todos deleted successfully", 
      user: deletedUser 
    });

  } catch (error) {
    console.log("deleteUser error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


module.exports = {
  registerUser,
  loginUser,
  logoutUser,
   deleteUser 
};
