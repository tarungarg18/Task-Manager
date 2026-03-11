import Task from "../models/Task.js";
import mongoose from "mongoose";

const STATUS = {
  PENDING: "Pending",
  COMPLETED: "Completed"
};

const normalizeStatus = (value) => {
  const status = String(value || "").toLowerCase();
  if (status === "pending") return STATUS.PENDING;
  if (status === "completed") return STATUS.COMPLETED;
  return null;
};

const isValidDate = (value) => !Number.isNaN(Date.parse(value));
const isValidTaskId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getTasks = async (req, res, next) => {
  try {
    const { status = "all" } = req.query;
    const filter = { user: req.user.userId };

    if (status.toLowerCase() !== "all") {
      const normalized = normalizeStatus(status);
      if (!normalized) {
        return res
          .status(400)
          .json({ message: "Invalid status. Use all, completed, or pending." });
      }
      filter.status = normalized;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.json({ tasks });
  } catch (error) {
    return next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const title = (req.body.title || "").trim();
    const description = (req.body.description || "").trim();
    const status = normalizeStatus(req.body.status) || STATUS.PENDING;
    const dueDate = req.body.dueDate;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (dueDate && !isValidDate(dueDate)) {
      return res.status(400).json({ message: "Due date must be a valid date" });
    }

    const task = await Task.create({
      user: req.user.userId,
      title,
      description,
      status,
      dueDate: dueDate || undefined
    });

    return res.status(201).json({ task });
  } catch (error) {
    return next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const { title, description, dueDate, status } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (typeof title === "string") {
      const trimmedTitle = title.trim();
      if (!trimmedTitle) {
        return res.status(400).json({ message: "Title cannot be empty" });
      }
      task.title = trimmedTitle;
    }

    if (typeof description === "string") {
      task.description = description.trim();
    }

    if (typeof status === "string") {
      const normalizedStatus = normalizeStatus(status);
      if (!normalizedStatus) {
        return res.status(400).json({ message: "Status must be Pending or Completed" });
      }
      task.status = normalizedStatus;
    }

    if (dueDate === null || dueDate === "") {
      task.dueDate = undefined;
    } else if (typeof dueDate === "string") {
      if (!isValidDate(dueDate)) {
        return res.status(400).json({ message: "Due date must be a valid date" });
      }
      task.dueDate = dueDate;
    }

    await task.save();

    return res.json({ task });
  } catch (error) {
    return next(error);
  }
};

export const updateTaskStatus = async (req, res, next) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const normalizedStatus = normalizeStatus(req.body.status);
    if (!normalizedStatus) {
      return res.status(400).json({ message: "Status must be Pending or Completed" });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.userId },
      { status: normalizedStatus },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ task });
  } catch (error) {
    return next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task deleted successfully" });
  } catch (error) {
    return next(error);
  }
};
