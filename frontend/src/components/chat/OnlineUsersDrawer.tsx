import { X, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useRoomStore from "../../stores/room.store";

interface OnlineUsersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const OnlineUsersDrawer = ({ isOpen, onClose }: OnlineUsersDrawerProps) => {
  const onlineUsers = useRoomStore((state) => state.onlineUsers);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-64 bg-surface border-l border-border z-50 lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Users size={16} className="text-primary" />
                Online — {onlineUsers.length}
              </div>
              <button
                onClick={onClose}
                className="text-muted hover:text-foreground transition-colors outline-none"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {onlineUsers.map((user) => (
                <div
                  key={user.id}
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
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default OnlineUsersDrawer;
