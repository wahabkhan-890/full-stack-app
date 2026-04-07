const express = require("express");
const userTodo = require("../model/todo.model");

// ===============Create Todo =================
const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "Both fields are required!" });
    }

    const newTodo = await userTodo.create({
      userId: req.userId,
      title,
      description,
    });

    res.status(201).json({ message: "Todo created successfully", todo: newTodo });

  } catch (error) {
    console.log("createTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//=============== Get all Todos ===============
const getTodo = async (req, res) => {
  try {
    const todos = await userTodo.find({ userId: req.userId }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "All todos fetched successfully",
      isSuccess: true,
      todos: todos,
    });

  } catch (error) {
    console.log("getTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//==================  Delete a Todo ====================
const deleteTodo = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedTodo = await userTodo.findOneAndDelete({ _id: id, userId: req.userId });

    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json({ message: "Todo deleted successfully", todo: deletedTodo });

  } catch (error) {
    console.log("deleteTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// =================== Update a Todo ====================
const update = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;

    const updatedTodo = await userTodo.findOneAndUpdate(
      { _id: id, userId: req.userId },
      updateData,
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json({ message: "Todo updated successfully", todo: updatedTodo });

  } catch (error) {
    console.log("updateTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
//================= get todo bu user ========================
const getTodosByUser = async (req, res) => {
  try {
    const userId = req.params.userId;

     const todos = await userTodo.find({ userId: userId });

    res.status(200).json({ todos });
  } catch (err) {
    console.log("GetTodosByUser Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  createTodo,
  getTodo,
  deleteTodo,
  update,
  getTodosByUser
};
