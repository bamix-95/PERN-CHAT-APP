import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ScrollToBottomProps {
  show: boolean;
  onClick: () => void;
}

const ScrollToBottom = ({ show, onClick }: ScrollToBottomProps) => (
  <AnimatePresence>
    {show && (
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        onClick={onClick}
        className="absolute bottom-20 right-6 w-9 h-9 flex items-center justify-center rounded-full bg-primary 
        text-primary-foreground shadow-lg hover:bg-primary-hover transition-colors outline-none z-10"
      >
        <ChevronDown size={18} />
      </motion.button>
    )}
  </AnimatePresence>
);

export default ScrollToBottom;
