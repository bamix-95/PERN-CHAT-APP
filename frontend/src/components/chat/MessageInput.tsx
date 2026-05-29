import { useState } from "react";
import { Send } from "lucide-react";
import { useSendMessage, useTyping } from "../../hooks/useSocket";

interface MessageInputProps {
  roomId: string;
}

const MessageInput = ({ roomId }: MessageInputProps) => {
  const [content, setContent] = useState("");
  const { sendMessage } = useSendMessage();
  const { startTyping } = useTyping(roomId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    sendMessage(roomId, content);
    setContent("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 px-4 py-3 border-t border-border bg-surface"
    >
      <input
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          startTyping();
        }}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-border bg-background text-foreground
         placeholder:text-muted outline-none focus:border-primary transition-colors"
      />
      <button
        type="submit"
        disabled={!content.trim()}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-primary-foreground 
        hover:bg-primary-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed outline-none shrink-0"
      >
        <Send size={16} />
      </button>
    </form>
  );
};

export default MessageInput;
