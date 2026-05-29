import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { users } from "../db/schema.js";
import { AppError } from "../utils/appError.js";

export const registerService = async (data) => {
  const { name, email, password } = data;

  const [userExist] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (userExist)
    throw new AppError({
      message: "Email is already in use.",
      statusCode: 409,
    });

  const hashedPassword = await bcrypt.hash(password, 12);

  const [newUser] = await db
    .insert(users)
    .values({ name, email, password: hashedPassword })
    .returning({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
    });

  return newUser;
};

export const loginService = async (data) => {
  const { email, password } = data;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (!user)
    throw new AppError({
      message: "Invalid email or password.",
      statusCode: 401,
    });

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid)
    throw new AppError({
      message: "Invalid email or password.",
      statusCode: 401,
    });

  const { password: _, ...safeUser } = user;

  return safeUser;
};

export const getUserByIdService = async (userId) => {
  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!user)
    throw new AppError({ message: "User not found.", statusCode: 404 });

  return user;
};
