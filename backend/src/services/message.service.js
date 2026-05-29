import { eq, desc } from "drizzle-orm";
import { db } from "../db/index.js";
import { messages, users } from "../db/schema.js";

export const getMessagesByRoomService = async (roomId, limit = 50) => {
  const result = await db
    .select({
      id: messages.id,
      content: messages.content,
      roomId: messages.roomId,
      authorId: messages.authorId,
      authorName: users.name,
      createdAt: messages.createdAt,
    })
    .from(messages)
    .innerJoin(users, eq(messages.authorId, users.id))
    .where(eq(messages.roomId, roomId))
    .orderBy(desc(messages.createdAt))
    .limit(limit);

  return result.reverse();
};

export const createMessageService = async (content, roomId, authorId) => {
  const [message] = await db
    .insert(messages)
    .values({ content, roomId, authorId })
    .returning();

  const [withAuthor] = await db
    .select({
      id: messages.id,
      content: messages.content,
      roomId: messages.roomId,
      authorId: messages.authorId,
      authorName: users.name,
      createdAt: messages.createdAt,
    })
    .from(messages)
    .innerJoin(users, eq(messages.authorId, users.id))
    .where(eq(messages.id, message.id))
    .limit(1);

  return withAuthor;
};
