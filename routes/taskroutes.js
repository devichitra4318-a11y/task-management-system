import express from "express";

import taskController from "../controllers/taskcontroller.js";
const router = express.Router();

// Create task
router.post("/", taskController.createTask);

// Task statistics
router.get("/stats", taskController.getTaskStats);

// Get all tasks
router.get("/", taskController.getTasks);

// Get single task
router.get("/:id", taskController.getTaskById);

// Update task
router.patch("/:id", taskController.updateTask);

// Delete task
router.delete("/:id", taskController.deleteTask);

export default router;