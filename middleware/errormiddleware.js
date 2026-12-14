const errorMiddleware = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  let message = err.message || "Internal Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid task ID or data";
  }

  if (err.code === 11000) {
    statusCode = 400;
    message = "Duplicate value";
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

export default errorMiddleware;