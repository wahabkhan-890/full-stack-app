const express = require("express");
const router = express.Router(); 
const upload = require("../middleware/upload");

const { registerUser, loginUser, deleteUser } = require("../controller/authController"); 

router.post("/register", upload.single("image"), registerUser);
router.post("/login", loginUser);
router.delete("/delete/:id", deleteUser);

module.exports = router;

