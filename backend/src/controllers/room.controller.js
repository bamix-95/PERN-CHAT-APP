import { asyncHandler } from "../utils/asyncHandler.js";
import {
  getAllRoomsService,
  getRoomByIdService,
  createRoomService,
  updateRoomService,
  deleteRoomService,
} from "../services/room.service.js";
import { getMessagesByRoomService } from "../services/message.service.js";

export const getAllRoomsController = asyncHandler(async (req, res) => {
  const rooms = await getAllRoomsService();
  res.status(200).json({ success: true, data: rooms });
});

export const getRoomByIdController = asyncHandler(async (req, res) => {
  const room = await getRoomByIdService(req.params.id);
  const messages = await getMessagesByRoomService(req.params.id);
  res.status(200).json({ success: true, data: { room, messages } });
});

export const createRoomController = asyncHandler(async (req, res) => {
  const room = await createRoomService(req.body, req.user.sub);
  res.status(201).json({ success: true, data: room });
});

export const updateRoomController = asyncHandler(async (req, res) => {
  const room = await updateRoomService(req.params.id, req.body, req.user.sub);
  res.status(200).json({ success: true, data: room });
});

export const deleteRoomController = asyncHandler(async (req, res) => {
  await deleteRoomService(req.params.id, req.user.sub);
  res
    .status(200)
    .json({ success: true, message: "Room deleted successfully." });
});
