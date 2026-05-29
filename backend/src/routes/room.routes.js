import { Router } from "express";
import {
  getAllRoomsController,
  getRoomByIdController,
  createRoomController,
  updateRoomController,
  deleteRoomController,
} from "../controllers/room.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createRoomSchema,
  updateRoomSchema,
} from "../validators/room.validator.js";

const router = Router();

router.get("/", getAllRoomsController);
router.get("/:id", authenticate, getRoomByIdController);
router.post(
  "/",
  authenticate,
  validate(createRoomSchema),
  createRoomController,
);
router.patch(
  "/:id",
  authenticate,
  validate(updateRoomSchema),
  updateRoomController,
);
router.delete("/:id", authenticate, deleteRoomController);

export default router;
