import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const EmptyState = ({ icon: Icon, title, description }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
    <div className="w-12 h-12 rounded-full bg-surface-raised flex items-center justify-center text-muted">
      <Icon size={22} />
    </div>
    <h3 className="font-bold text-foreground">{title}</h3>
    <p className="text-sm text-muted max-w-xs">{description}</p>
  </div>
);

export default EmptyState;
