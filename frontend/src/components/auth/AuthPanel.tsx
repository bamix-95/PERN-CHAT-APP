import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { MessageCircle, Users, Zap } from "lucide-react";

const slides = [
  {
    icon: MessageCircle,
    title: "Real-time messaging",
    description:
      "Send and receive messages instantly with zero delay. Stay connected with your team no matter where they are.",
    bg: "bg-emerald-500",
    pattern: "chat",
  },
  {
    icon: Users,
    title: "Group conversations",
    description:
      "Create rooms for your team, project, or community. Bring everyone together in one place.",
    bg: "bg-teal-500",
    pattern: "group",
  },
  {
    icon: Zap,
    title: "Lightning fast",
    description:
      "Built with WebSockets for instant delivery. No refreshing, no waiting — just seamless communication.",
    bg: "bg-emerald-600",
    pattern: "fast",
  },
];

const ChatBubble = ({
  message,
  align,
  delay,
}: {
  message: string;
  align: "left" | "right";
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className={`flex ${align === "right" ? "justify-end" : "justify-start"}`}
  >
    <div
      className={`px-4 py-2.5 rounded-2xl text-sm font-medium max-w-[80%] ${
        align === "right"
          ? "bg-white text-emerald-700 rounded-br-sm"
          : "bg-white/20 text-white rounded-bl-sm"
      }`}
    >
      {message}
    </div>
  </motion.div>
);

const SlideContent = ({ slide }: { slide: (typeof slides)[0] }) => {
  const Icon = slide.icon;
  return (
    <motion.div
      key={slide.title}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 flex flex-col justify-between p-10"
    >
      <div className="flex-1 flex flex-col justify-center gap-3 mb-8">
        <ChatBubble
          message="Hey, is everyone ready for the meeting?"
          align="left"
          delay={0.2}
        />
        <ChatBubble
          message="Just joined the room! 👋"
          align="right"
          delay={0.4}
        />
        <ChatBubble
          message="Same here, let's get started"
          align="left"
          delay={0.6}
        />
        <ChatBubble
          message="Sharing my screen now..."
          align="right"
          delay={0.8}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-1.5 pl-1"
        >
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                  delay: i * 0.15,
                }}
                className="w-2 h-2 rounded-full bg-white/60"
              />
            ))}
          </div>
          <span className="text-white/60 text-xs">Alex is typing...</span>
        </motion.div>
      </div>

      <div className="space-y-3">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
          <Icon size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-display text-white font-bold leading-tight">
          {slide.title}
        </h2>
        <p className="text-white/70 text-sm leading-relaxed max-w-xs">
          {slide.description}
        </p>
      </div>
    </motion.div>
  );
};

const AuthPanel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`relative hidden lg:flex flex-col h-full ${slides[current].bg} transition-colors duration-700 overflow-hidden rounded-2xl`}
    >
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 p-8">
        <div className="flex items-center gap-2">
          <MessageCircle size={22} className="text-white" />
          <span className="text-white font-bold text-lg tracking-tight">
            Chatly
          </span>
        </div>
      </div>

      <div className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <SlideContent key={current} slide={slides[current]} />
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex items-center gap-2 p-8">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full outline-none ${
              i === current ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default AuthPanel;
