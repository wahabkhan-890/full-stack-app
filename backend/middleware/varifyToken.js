require("dotenv").config(); // 
const redisClient = require("../config/redis"); 


const jwt = require("jsonwebtoken");

const SECRET = process.env.SECRET;

// =============== ADD (only safety check)====================
if (!SECRET) {
  console.log("JWT SECRET missing in .env");
  process.exit(1);
}

const verifyToken =async (req, res, next) => {
  try {
     console.log("AUTH HEADER:", req.headers.authorization); 

    // Authorization header check
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        isSuccess: false,
        message: "Access denied. No token provided",
      });

    }

    //============== Token extraction ====================
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        isSuccess: false,
        message: "Invalid token format",
      });
    }

    //================ Token verification ====================
    const decoded = jwt.verify(token, SECRET);
    const isBlacklisted = await redisClient.get(token);
    console.log("BLACKLIST CHECK:", isBlacklisted);
    if(isBlacklisted){
     return res.status(401).json({
        isSuccess:false,
        message:"token has been logout"
      })
    }

    //========= Save payload ===============
    req.user = decoded;

    //========== Extract userId =============
    req.userId = decoded.id;

     if (req.params.userId) {
      if (req.user.role !== "admin" && req.params.userId !== req.userId) {
        return res.status(403).json({
          message: "Access denied: Only admin can view others todos",
        });
      }
    }

    next(); // =========== go next controller ===================

  } catch (error) {

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        isSuccess: false,
        message: "Invalid token",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        isSuccess: false,
        message: "Token expired",
      });
    }

    res.status(500).json({
      isSuccess: false,
      message: "Internal server error",
    });
  }
};

module.exports = verifyToken;
