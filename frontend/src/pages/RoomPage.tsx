import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Hash, Trash2, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useGetRoomById, useDeleteRoom } from "../hooks/useRoom";
import { useJoinRoom } from "../hooks/useSocket";
import useRoomStore from "../stores/room.store";
import useAuthStore from "../stores/auth.store";
import MessageList from "../components/chat/MessageList";
import MessageInput from "../components/chat/MessageInput";
import OnlineUsers from "../components/chat/OnlineUsers";
import OnlineUsersDrawer from "../components/chat/OnlineUsersDrawer";
import Spinner from "../components/ui/Spinner";
import usePageTitle from "../hooks/usePageTitle";

const RoomPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showDrawer, setShowDrawer] = useState(false);

  const { isLoading } = useGetRoomById(id!);
  useJoinRoom(id!);

  const room = useRoomStore((state) => state.selectedRoom);
  const messages = useRoomStore((state) => state.messages);
  const onlineUsers = useRoomStore((state) => state.onlineUsers);
  const user = useAuthStore((state) => state.user);
  const { remove, isLoading: deleting } = useDeleteRoom();

  usePageTitle(room?.name ?? "Room");

  const isCreator = user?.id === room?.creatorId;

  const handleDelete = async () => {
    await remove(id!, () => navigate("/rooms"));
  };

  if (isLoading) return <Spinner />;
  if (!room) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-[calc(100vh-56px)]"
    >
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/rooms")}
              className="text-muted hover:text-foreground transition-colors outline-none"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Hash size={16} />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-foreground text-sm truncate">
                {room.name}
              </h1>
              <p className="text-xs text-muted line-clamp-1 hidden sm:block">
                {room.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDrawer(true)}
              className="lg:hidden flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-muted border border-border rounded-lg hover:text-foreground transition-colors outline-none"
            >
              <Users size={14} />
              {onlineUsers.length}
            </button>

            {isCreator && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-error border border-error/30 hover:bg-error hover:text-error-foreground rounded-lg transition-colors outline-none disabled:opacity-50"
              >
                <Trash2 size={13} />
                <span className="hidden sm:inline">Delete</span>
              </button>
            )}
          </div>
        </div>

        <MessageList messages={messages} roomName={room.name} />

        <MessageInput roomId={id!} />
      </div>

      <OnlineUsers />

      <OnlineUsersDrawer
        isOpen={showDrawer}
        onClose={() => setShowDrawer(false)}
      />
    </motion.div>
  );
};

export default RoomPage;
