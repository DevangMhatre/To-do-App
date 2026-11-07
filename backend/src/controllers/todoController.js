import Todo from "../models/Todo.js";

export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll({
      attributes: { exclude: ["description"] },
      order: [["id", "ASC"]],
    });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTodo = async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      startDate,
      endDate,
      progress,
    } = req.body;

    if (!title || !title.trim() || !startDate || !endDate) {
      return res
        .status(400)
        .json({ message: "Title, start date and end date are required" });
    }
    if (endDate < startDate) {
      return res
        .status(400)
        .json({ message: "End date cannot be before start date" });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description,
      status,
      priority,
      startDate,
      endDate,
      progress: Number(progress) || 0,
    });
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    const {
      title,
      description,
      status,
      priority,
      startDate,
      endDate,
      progress,
    } = req.body;

    if (!title || !title.trim() || !startDate || !endDate) {
      return res
        .status(400)
        .json({ message: "Title, start date and end date are required" });
    }
    if (endDate < startDate) {
      return res
        .status(400)
        .json({ message: "End date cannot be before start date" });
    }

    await todo.update({
      title: title.trim(),
      description,
      status,
      priority,
      startDate,
      endDate,
      progress: Number(progress) || 0,
    });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    await todo.destroy();
    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
