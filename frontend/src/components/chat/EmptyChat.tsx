import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const EmptyChat = ({ roomName }: { roomName: string }) => (
  <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary"
    >
      <MessageCircle size={26} />
    </motion.div>
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-1.5"
    >
      <h3 className="font-bold text-foreground">Welcome to #{roomName}</h3>
      <p className="text-sm text-muted max-w-xs">
        This is the beginning of the conversation. Be the first to say
        something!
      </p>
    </motion.div>
  </div>
);

export default EmptyChat;
