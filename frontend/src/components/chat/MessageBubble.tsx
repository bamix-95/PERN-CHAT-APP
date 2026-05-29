import { motion } from "framer-motion";
import type { Message } from "../../@types";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  showAvatar: boolean;
}

const formatTime = (date: string) =>
  new Date(date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

const MessageBubble = ({ message, isOwn, showAvatar }: MessageBubbleProps) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.2 }}
    className={`flex items-end gap-2 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
  >
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
        showAvatar ? "bg-primary/10 text-primary" : "opacity-0"
      }`}
    >
      {message.authorName.charAt(0).toUpperCase()}
    </div>

    <div
      className={`flex flex-col gap-1 max-w-[70%] ${isOwn ? "items-end" : "items-start"}`}
    >
      {showAvatar && !isOwn && (
        <span className="text-xs text-muted font-medium px-1">
          {message.authorName}
        </span>
      )}
      <div
        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isOwn
            ? "bg-primary text-primary-foreground rounded-br-sm"
            : "bg-surface border border-border text-foreground rounded-bl-sm"
        }`}
      >
        {message.content}
      </div>
      <span className="text-xs text-muted px-1">
        {formatTime(message.createdAt)}
      </span>
    </div>
  </motion.div>
);

export default MessageBubble;
