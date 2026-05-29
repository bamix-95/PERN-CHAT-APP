import { motion } from "framer-motion";
import AuthPanel from "../auth/AuthPanel";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 lg:p-6">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-4 lg:gap-6 lg:h-170">
        {/* Left panel */}
        <AuthPanel />

        {/* Right panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-10"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
