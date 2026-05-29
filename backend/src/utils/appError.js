export class AppError extends Error {
  constructor({
    message = "Something went wrong",
    statusCode = 500,
    success = false,
    errors = null,
  }) {
    super(message);
    this.name = "AppError";
    this.success = success;
    this.message = message;
    this.statusCode = statusCode;
    this.errors = errors;
    this.timestamp = new Date().toISOString();
    Error.captureStackTrace(this, this.constructor);
  }
}
