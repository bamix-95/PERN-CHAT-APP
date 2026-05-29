import { create } from "zustand";
import type { Room, Message, OnlineUser } from "../@types";

interface RoomStoreProps {
  rooms: Room[];
  selectedRoom: Room | null;
  messages: Message[];
  onlineUsers: OnlineUser[];
  typingUsers: string[];
  setRooms: (rooms: Room[]) => void;
  setSelectedRoom: (room: Room) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  addRoom: (room: Room) => void;
  updateRoom: (room: Room) => void;
  deleteRoom: (id: string) => void;
  setOnlineUsers: (users: OnlineUser[]) => void;
  addTypingUser: (name: string) => void;
  removeTypingUser: (name: string) => void;
}

const useRoomStore = create<RoomStoreProps>()((set) => ({
  rooms: [],
  selectedRoom: null,
  messages: [],
  onlineUsers: [],
  typingUsers: [],

  setRooms: (rooms) => set({ rooms }),
  setSelectedRoom: (room) => set({ selectedRoom: room }),
  setMessages: (messages) => set({ messages }),

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  addRoom: (room) => set((state) => ({ rooms: [room, ...state.rooms] })),

  updateRoom: (room) =>
    set((state) => ({
      rooms: state.rooms.map((r) => (r.id === room.id ? room : r)),
      selectedRoom:
        state.selectedRoom?.id === room.id ? room : state.selectedRoom,
    })),

  deleteRoom: (id) =>
    set((state) => ({
      rooms: state.rooms.filter((r) => r.id !== id),
      selectedRoom: state.selectedRoom?.id === id ? null : state.selectedRoom,
    })),

  setOnlineUsers: (users) => set({ onlineUsers: users }),

  addTypingUser: (name) =>
    set((state) => ({
      typingUsers: state.typingUsers.includes(name)
        ? state.typingUsers
        : [...state.typingUsers, name],
    })),

  removeTypingUser: (name) =>
    set((state) => ({
      typingUsers: state.typingUsers.filter((u) => u !== name),
    })),
}));

export default useRoomStore;
