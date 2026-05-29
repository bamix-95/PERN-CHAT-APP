import { AppError } from "../utils/appError.js";

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((i) => ({
      message: i.message,
      path: i.path.join("."),
    }));

    throw new AppError({
      message: "Validation Error",
      statusCode: 422,
      errors,
    });
  }

  req.body = result.data;
  next();
};
