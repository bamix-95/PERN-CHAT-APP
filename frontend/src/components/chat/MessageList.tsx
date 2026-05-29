import { useEffect, useRef, useState } from "react";
import type { Message } from "../../@types";
import MessageBubble from "./MessageBubble";
import EmptyChat from "./EmptyChat";
import ScrollToBottom from "./ScrollToBottom";
import useAuthStore from "../../stores/auth.store";
import useRoomStore from "../../stores/room.store";
import { motion } from "framer-motion";

interface MessageListProps {
  messages: Message[];
  roomName: string;
}

const MessageList = ({ messages, roomName }: MessageListProps) => {
  const user = useAuthStore((state) => state.user);
  const typingUsers = useRoomStore((state) => state.typingUsers);
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUsers]);

  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    setShowScrollBtn(distanceFromBottom > 200);
  };

  if (messages.length === 0) return <EmptyChat roomName={roomName} />;

  return (
    <div className="relative flex-1 min-h-0">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto px-4 py-4 space-y-2"
      >
        {messages.map((message, i) => {
          const isOwn = message.authorId === user?.id;
          const prevMessage = messages[i - 1];
          const showAvatar =
            !prevMessage || prevMessage.authorId !== message.authorId;

          return (
            <MessageBubble
              key={message.id}
              message={message}
              isOwn={isOwn}
              showAvatar={showAvatar}
            />
          );
        })}

        {typingUsers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-end gap-2"
          >
            <div
              className="w-7 h-7 rounded-full bg-surface-raised flex items-center justify-center text-xs font-bold text-muted 
            shrink-0"
            >
              ?
            </div>
            <div className="bg-surface border border-border rounded-2xl rounded-bl-sm px-4 py-2.5">
              <div className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8,
                      delay: i * 0.15,
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-muted"
                  />
                ))}
              </div>
            </div>
            <span className="text-xs text-muted">
              {typingUsers.join(", ")} {typingUsers.length === 1 ? "is" : "are"}{" "}
              typing
            </span>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      <ScrollToBottom show={showScrollBtn} onClick={scrollToBottom} />
    </div>
  );
};

export default MessageList;
