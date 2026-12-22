
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskroutes.js";
import errorMiddleware from "./middleware/errormiddleware.js";

const app = express();

// Middleware
app.use(express.json());

// Connect MongoDB before handling requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running"
  });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Invalid routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Error handling
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "production") {
  connectDB()
    .then(() => {
      app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Server startup failed:", error.message);
    });
}

export default app;
