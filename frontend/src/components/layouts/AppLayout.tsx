import { Outlet } from "react-router-dom";
import { MessageCircle, Hash, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLogout } from "../../hooks/useAuth";
import { useSocket } from "../../hooks/useSocket";
import useAuthStore from "../../stores/auth.store";

const AppLayout = () => {
  useSocket();
  const { signOut, isLoading } = useLogout();
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-surface sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            to="/rooms"
            className="flex items-center gap-2 font-bold text-foreground"
          >
            <MessageCircle size={20} className="text-primary" />
            Chatly
          </Link>

          <nav className="flex items-center gap-1">
            <Link
              to="/rooms"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                ${isActive("/rooms") ? "bg-primary/10 text-primary" : "text-muted hover:text-foreground"}`}
            >
              <Hash size={16} />
              Rooms
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted">
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline font-medium text-foreground">
                {user?.name.split(" ")[0]}
              </span>
            </div>
            <button
              onClick={signOut}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-muted hover:text-error transition-colors outline-none disabled:opacity-50"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
