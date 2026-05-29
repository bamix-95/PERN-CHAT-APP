import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Users,
  Zap,
  ArrowRight,
  Hash,
  Shield,
} from "lucide-react";
import useAuthStore from "../stores/auth.store";
import usePageTitle from "../hooks/usePageTitle";

const features = [
  {
    icon: MessageCircle,
    title: "Real-time messaging",
    description:
      "Send and receive messages instantly with zero delay powered by WebSockets.",
  },
  {
    icon: Users,
    title: "Group rooms",
    description:
      "Create public rooms for your team, project, or community. Anyone can join.",
  },
  {
    icon: Zap,
    title: "Typing indicators",
    description:
      "See when someone is typing in real time. Never talk over each other again.",
  },
  {
    icon: Hash,
    title: "Organized channels",
    description:
      "Keep conversations focused with dedicated rooms for every topic.",
  },
  {
    icon: Shield,
    title: "Secure by default",
    description:
      "Auth powered by httpOnly cookies and JWT. Your data stays safe.",
  },
  {
    icon: Users,
    title: "Online presence",
    description:
      "Always know who's active in a room with live online user tracking.",
  },
];

const stats = [
  { value: "< 50ms", label: "Message latency" },
  { value: "100%", label: "Free forever" },
  { value: "∞", label: "Rooms & messages" },
];

const HomePage = () => {
  usePageTitle("Real-time Chat");
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b border-border bg-surface sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <MessageCircle size={20} className="text-primary" />
            Chatly
          </div>
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/rooms"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors"
              >
                Go to Rooms
                <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20 sm:py-28 flex flex-col items-center text-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Real-time chat powered by WebSockets
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight max-w-3xl mx-auto">
            Chat that feels <span className="text-primary">instant.</span>
          </h1>

          <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed">
            Create rooms, invite your team, and chat in real time. No setup
            required just sign up and start talking.
          </p>

          <div className="flex items-center gap-3 justify-center flex-wrap">
            <Link
              to="/register"
              className="flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors"
            >
              Start chatting free
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/rooms"
              className="px-6 py-3 text-sm font-semibold text-muted border border-border rounded-lg hover:text-foreground hover:border-foreground transition-colors"
            >
              Browse rooms
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-lg bg-surface border border-border rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-raised">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <Hash size={14} className="text-primary" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              general
            </span>
            <div className="ml-auto flex items-center gap-1.5 text-xs text-success font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              3 online
            </div>
          </div>
          <div className="p-4 space-y-3">
            {[
              { name: "Alex", msg: "Hey everyone! 👋", own: false },
              { name: "You", msg: "Hey! What's up?", own: true },
              { name: "Jordan", msg: "Just joined the room!", own: false },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: item.own ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className={`flex items-end gap-2 ${item.own ? "flex-row-reverse" : ""}`}
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div
                  className={`px-3 py-2 rounded-xl text-sm ${
                    item.own
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-surface-raised text-foreground rounded-bl-sm"
                  }`}
                >
                  {item.msg}
                </div>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex items-center gap-1.5"
            >
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8,
                      delay: i * 0.15,
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-muted"
                  />
                ))}
              </div>
              <span className="text-xs text-muted">Alex is typing...</span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-1"
            >
              <span className="text-2xl sm:text-3xl font-bold text-foreground">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-2"
        >
          <h2 className="text-3xl font-bold text-foreground">
            Everything you need
          </h2>
          <p className="text-muted">
            No bloat. Just fast, reliable real-time communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col gap-3 p-5 bg-surface border border-border rounded-xl hover:border-primary transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <feature.icon size={18} />
              </div>
              <h3 className="font-bold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-6 p-12 bg-surface border border-border rounded-2xl"
        >
          <h2 className="text-3xl font-bold text-foreground">
            Ready to start chatting?
          </h2>
          <p className="text-muted max-w-sm">
            Free forever. No credit card required. Just create an account and
            go.
          </p>
          <Link
            to="/register"
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors"
          >
            Create your account
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <MessageCircle size={16} className="text-primary" />
            Chatly
          </div>
          <p className="text-xs text-muted">
            Built with React, Node.js, and Socket.io
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
