const express = require("express");
const redisClient = require("../config/redis");

const router = express.Router();

const verifyToken = require("../middleware/varifyToken");


const User = require("../model/user.model");
const { source } = require("../config/cloudinary");

router.get("/", verifyToken, async (req, res) => {
  try {
    const cachedUser = await redisClient.get("users");

    if (cachedUser) {
      return res.status(200).json({
        source: "redis",
        users: JSON.parse(cachedUser)
      });
    }

    const users = await User.find().select("-password");

    await redisClient.setEx("users", 60, JSON.stringify(users));

    return res.status(200).json({
      source: "database",
      users
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error"
    });
  }
});



module.exports = router;
