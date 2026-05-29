import { useEffect, useRef } from "react";
import { socket } from "../lib/socket";
import useRoomStore from "../stores/room.store";
import useAuthStore from "../stores/auth.store";
import type { Message, OnlineUser } from "../@types";

export const useSocket = () => {
  const user = useAuthStore((state) => state.user);
  const addMessage = useRoomStore((state) => state.addMessage);
  const setOnlineUsers = useRoomStore((state) => state.setOnlineUsers);
  const addTypingUser = useRoomStore((state) => state.addTypingUser);
  const removeTypingUser = useRoomStore((state) => state.removeTypingUser);

  useEffect(() => {
    if (!user) return;

    socket.connect();

    socket.on("new_message", (message: Message) => {
      addMessage(message);
    });

    socket.on("online_users", (users: OnlineUser[]) => {
      setOnlineUsers(users);
    });

    socket.on("typing", ({ userName }: { userName: string }) => {
      addTypingUser(userName);
    });

    socket.on("stop_typing", ({ userName }: { userName: string }) => {
      removeTypingUser(userName);
    });

    return () => {
      socket.off("new_message");
      socket.off("online_users");
      socket.off("typing");
      socket.off("stop_typing");
      socket.disconnect();
    };
  }, [addMessage, addTypingUser, removeTypingUser, setOnlineUsers, user]);
};

export const useJoinRoom = (roomId: string) => {
  const user = useAuthStore((state) => state.user);
  const setOnlineUsers = useRoomStore((state) => state.setOnlineUsers);

  useEffect(() => {
    if (!user || !roomId) return;

    socket.emit("join_room", {
      roomId,
      userId: user.id,
      userName: user.name,
    });

    socket.on("online_users", (users: OnlineUser[]) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.emit("leave_room", { roomId, userId: user.id });
      socket.off("online_users");
    };
  }, [roomId, setOnlineUsers, user]);
};

export const useSendMessage = () => {
  const user = useAuthStore((state) => state.user);

  const sendMessage = (roomId: string, content: string) => {
    if (!content.trim() || !user) return;
    socket.emit("send_message", {
      roomId,
      content: content.trim(),
      authorId: user.id,
    });
  };

  return { sendMessage };
};

export const useTyping = (roomId: string) => {
  const user = useAuthStore((state) => state.user);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startTyping = () => {
    if (!user) return;
    socket.emit("typing", { roomId, userName: user.name });

    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      socket.emit("stop_typing", { roomId, userName: user.name });
    }, 2000);
  };

  return { startTyping };
};
