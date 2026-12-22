
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskroutes.js";
import errorMiddleware from "./middleware/errormiddleware.js";

const app = express();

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

// Invalid route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Error handling
app.use(errorMiddleware);

// Start server after connecting to MongoDB
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

export default app;
