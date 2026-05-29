export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  creatorId: string;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  content: string;
  roomId: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export interface OnlineUser {
  id: string;
  name: string;
}
