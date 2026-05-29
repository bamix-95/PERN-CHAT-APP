import { Link } from "react-router-dom";
import { MessageCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "../hooks/usePageTitle";

const NotFoundPage = () => {
  usePageTitle("404 Not Found");

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-16 h-16 flex items-center justify-center rounded-2xl bg-primary/10 text-primary"
      >
        <MessageCircle size={28} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2"
      >
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <p className="text-xl font-bold text-foreground">Page not found</p>
        <p className="text-sm text-muted max-w-xs">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </motion.div>
    </main>
  );
};

export default NotFoundPage;
