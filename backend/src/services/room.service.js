import { eq, count } from "drizzle-orm";
import { db } from "../db/index.js";
import { rooms, messages } from "../db/schema.js";
import { AppError } from "../utils/appError.js";
import { generateSlug } from "../utils/slug.utils.js";

export const getAllRoomsService = async () => {
  return await db
    .select({
      id: rooms.id,
      name: rooms.name,
      slug: rooms.slug,
      description: rooms.description,
      creatorId: rooms.creatorId,
      createdAt: rooms.createdAt,
      updatedAt: rooms.updatedAt,
      messageCount: count(messages.id),
    })
    .from(rooms)
    .leftJoin(messages, eq(messages.roomId, rooms.id))
    .groupBy(rooms.id)
    .orderBy(rooms.createdAt);
};

export const getRoomByIdService = async (id) => {
  const [room] = await db.select().from(rooms).where(eq(rooms.id, id)).limit(1);

  if (!room)
    throw new AppError({ message: "Room not found.", statusCode: 404 });

  return room;
};

export const createRoomService = async (data, creatorId) => {
  const { name, description } = data;
  const slug = generateSlug(name);

  const [slugExists] = await db
    .select()
    .from(rooms)
    .where(eq(rooms.slug, slug))
    .limit(1);

  if (slugExists)
    throw new AppError({
      message: "A room with this name already exists.",
      statusCode: 409,
    });

  const [room] = await db
    .insert(rooms)
    .values({ name, slug, description, creatorId })
    .returning();

  return room;
};

export const updateRoomService = async (id, data, userId) => {
  const [room] = await db.select().from(rooms).where(eq(rooms.id, id)).limit(1);

  if (!room)
    throw new AppError({ message: "Room not found.", statusCode: 404 });

  if (room.creatorId !== userId)
    throw new AppError({
      message: "Not authorized to update this room.",
      statusCode: 403,
    });

  const [updated] = await db
    .update(rooms)
    .set({
      ...data,
      ...(data.name && { slug: generateSlug(data.name) }),
    })
    .where(eq(rooms.id, id))
    .returning();

  return updated;
};

export const deleteRoomService = async (id, userId) => {
  const [room] = await db.select().from(rooms).where(eq(rooms.id, id)).limit(1);

  if (!room)
    throw new AppError({ message: "Room not found.", statusCode: 404 });

  if (room.creatorId !== userId)
    throw new AppError({
      message: "Not authorized to delete this room.",
      statusCode: 403,
    });

  await db.delete(rooms).where(eq(rooms.id, id));
};
