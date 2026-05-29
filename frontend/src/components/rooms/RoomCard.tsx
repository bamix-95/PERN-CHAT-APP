import { useNavigate } from "react-router-dom";
import { Hash, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import type { Room } from "../../@types";

interface RoomCardProps {
  room: Room;
  onlineCount?: number;
}

const RoomCard = ({ room, onlineCount = 0 }: RoomCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={() => navigate(`/rooms/${room.id}`)}
      className="flex flex-col gap-3 p-5 bg-surface border border-border rounded-xl hover:border-primary cursor-pointer transition-colors group"
    >
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Hash size={18} />
        </div>
        {onlineCount > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-success font-medium">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            {onlineCount} online
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
          {room.name}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{room.description}</p>
      </div>
      <div className="flex items-center gap-3 text-xs text-muted">
        <div className="flex items-center gap-1">
          <MessageSquare size={12} />
          {room.messageCount} {room.messageCount === 1 ? "message" : "messages"}
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;
