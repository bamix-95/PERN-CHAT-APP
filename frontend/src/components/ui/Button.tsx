import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: LucideIcon;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const Button = ({
  label,
  icon: Icon,
  isLoading,
  fullWidth,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={isLoading}
      className={`flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm 
        font-semibold px-4 py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed
        ${fullWidth ? "w-full" : "w-fit"}
        ${className ?? ""}`}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
      ) : (
        Icon && <Icon size={18} />
      )}
      {label}
    </button>
  );
};

export default Button;
