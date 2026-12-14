import express from "express";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} from "../controllers/taskController.js";

const router = express.Router();

// Create task
router.post("/", createTask);

// Task statistics
router.get("/stats", getTaskStats);

// Get all tasks
router.get("/", getTasks);

// Get single task
router.get("/:id", getTaskById);

// Update task
router.patch("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

export default router;