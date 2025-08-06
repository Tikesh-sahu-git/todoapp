const Todo = require("../model/todo.js"); // ✅ Renamed to Todo

const createTodo = async (req, res) => {
  const { title, description } = req.body;

  // Validate required fields
  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required",
    });
  }

  try {
    const newTodo = await Todo.create({ title, description });
    return res.status(201).json(newTodo); // ✅ Already saved
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getallTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    return res.status(200).json(todos);
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const update = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  // Validate required fields
  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required",
    });
  }
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }
    return res.status(200).json({
      updatedTodo,
      message: "Todo updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteTodo = async (req, res) => {
    const { id } = req.params;
  const { title, description } = req.body;
  // Validate required fields
  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required",
    });
  }
  try {
    const deletedTodo = await Todo.findByIdAndDelete(id);
    if (!deletedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }
    return res.status(200).json({
      message: "Todo deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


module.exports = {
  createTodo,
  getallTodos,
  update,
  deleteTodo,
};
