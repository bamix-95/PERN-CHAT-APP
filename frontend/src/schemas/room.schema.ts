import { z } from "zod";

export const createRoomSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters.").max(50),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters.")
    .max(300),
});

export const updateRoomSchema = createRoomSchema.partial();

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
export type UpdateRoomInput = z.infer<typeof updateRoomSchema>;
