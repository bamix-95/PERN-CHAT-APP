import { Server } from "socket.io";
import { env } from "./config/env.js";
import { createMessageService } from "./services/message.service.js";

const roomUsers = new Map();

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.CLIENT_URL,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("join_room", async ({ roomId, userId, userName }) => {
      socket.join(roomId);
      socket.data.userId = userId;
      socket.data.userName = userName;
      socket.data.roomId = roomId;

      if (!roomUsers.has(roomId)) roomUsers.set(roomId, new Map());
      roomUsers.get(roomId).set(userId, userName);

      const users = Array.from(roomUsers.get(roomId).entries()).map(
        ([id, name]) => ({ id, name }),
      );

      io.to(roomId).emit("online_users", users);
      socket.to(roomId).emit("user_joined", { userId, userName });
    });

    socket.on("leave_room", ({ roomId, userId }) => {
      socket.leave(roomId);

      if (roomUsers.has(roomId)) {
        roomUsers.get(roomId).delete(userId);
        if (roomUsers.get(roomId).size === 0) roomUsers.delete(roomId);
        else {
          const users = Array.from(roomUsers.get(roomId).entries()).map(
            ([id, name]) => ({ id, name }),
          );
          io.to(roomId).emit("online_users", users);
        }
      }

      socket
        .to(roomId)
        .emit("user_left", { userId, userName: socket.data.userName });
    });

    socket.on("send_message", async ({ roomId, content, authorId }) => {
      try {
        const message = await createMessageService(content, roomId, authorId);
        io.to(roomId).emit("new_message", message);
      } catch (error) {
        socket.emit("error", { message: "Failed to send message." });
      }
    });

    socket.on("typing", ({ roomId, userName }) => {
      socket.to(roomId).emit("typing", { userName });
    });

    socket.on("stop_typing", ({ roomId, userName }) => {
      socket.to(roomId).emit("stop_typing", { userName });
    });

    socket.on("disconnect", () => {
      const { userId, roomId, userName } = socket.data;
      if (roomId && userId && roomUsers.has(roomId)) {
        roomUsers.get(roomId).delete(userId);
        if (roomUsers.get(roomId).size === 0) roomUsers.delete(roomId);
        else {
          const users = Array.from(roomUsers.get(roomId).entries()).map(
            ([id, name]) => ({ id, name }),
          );
          io.to(roomId).emit("online_users", users);
        }
        socket.to(roomId).emit("user_left", { userId, userName });
      }
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};
