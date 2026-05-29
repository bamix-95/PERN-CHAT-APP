import { AppError } from "../utils/appError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { verifyToken } from "../utils/token.utils.js";

export const authenticate = asyncHandler(async (req, res, next) => {
  const accessToken = req.cookies?.accessToken;

  if (!accessToken)
    throw new AppError({
      message: "Unauthenticated, please login.",
      statusCode: 401,
    });

  const decoded = verifyToken(accessToken);
  req.user = decoded;
  next();
});
