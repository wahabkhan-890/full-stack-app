const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/varifyToken");

const {
  createTodo,
  getTodo,
  deleteTodo,
  update,
  getTodosByUser, // ✅ added
} = require("../controller/todoController");

router.use(verifyToken);

router.post("/", createTodo);
router.get("/", getTodo);

// ✅ THIS WAS MISSING
router.get("/user/:userId", getTodosByUser);

router.patch("/:id", update);
router.delete("/:id", deleteTodo);

module.exports = router;