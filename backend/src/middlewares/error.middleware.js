import { AppError } from "../utils/appError.js";

export const notFoundHandler = (req, res, next) => {
  next(
    new AppError({
      message: `Route ${req.originalUrl} not found`,
      statusCode: 404,
    }),
  );
};

export const errorHandler = (err, req, res, next) => {
  console.error(`Error Occurred on PATH: ${req.originalUrl}`, err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors,
      timestamp: err.timestamp,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
    timestamp: new Date().toISOString(),
  });
};
