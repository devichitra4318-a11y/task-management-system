import "dotenv/config";

import express from "express";

import connectDB from "./config/db.js";

import taskRoutes from "./routes/taskRoutes.js";

import errorMiddleware from "./middleware/errormiddleware.js";

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running"
  });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Error handling
app.use(errorMiddleware);

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();