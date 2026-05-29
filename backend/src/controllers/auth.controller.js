import { asyncHandler } from "../utils/asyncHandler.js";
import {
  loginService,
  registerService,
  getUserByIdService,
} from "../services/auth.service.js";
import { signAndSendAuthToken } from "../utils/token.utils.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";
import { env } from "../config/env.js";

export const register = [
  validate(registerSchema),
  asyncHandler(async (req, res) => {
    const user = await registerService(req.body);
    signAndSendAuthToken(res, user.id);
    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: { user },
    });
  }),
];

export const login = [
  validate(loginSchema),
  asyncHandler(async (req, res) => {
    const user = await loginService(req.body);
    signAndSendAuthToken(res, user.id);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user },
    });
  }),
];

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await getUserByIdService(req.user.sub);
  return res.status(200).json({
    success: true,
    data: { user },
  });
});
