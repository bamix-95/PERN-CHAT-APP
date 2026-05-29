import { Users } from "lucide-react";
import useRoomStore from "../../stores/room.store";
import { motion, AnimatePresence } from "framer-motion";

const OnlineUsers = () => {
  const onlineUsers = useRoomStore((state) => state.onlineUsers);

  return (
    <div className="w-56 hidden lg:flex flex-col border-l border-border bg-surface">
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Users size={16} className="text-primary" />
          Online — {onlineUsers.length}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        <AnimatePresence>
          {onlineUsers.map((user) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg"
            >
              <div className="relative">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-surface" />
              </div>
              <span className="text-sm text-foreground font-medium truncate">
                {user.name}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnlineUsers;
