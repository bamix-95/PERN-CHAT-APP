import { Hash } from "lucide-react";
import type { Room } from "../../@types";
import RoomCard from "./RoomCard";
import EmptyState from "../ui/EmptyState";
import { motion } from "framer-motion";

interface RoomListProps {
  rooms: Room[];
}

const RoomList = ({ rooms }: RoomListProps) => {
  if (rooms.length === 0)
    return (
      <EmptyState
        icon={Hash}
        title="No rooms yet"
        description="Create the first room and start chatting."
      />
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {rooms.map((room, i) => (
        <motion.div
          key={room.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <RoomCard room={room} />
        </motion.div>
      ))}
    </div>
  );
};

export default RoomList;
