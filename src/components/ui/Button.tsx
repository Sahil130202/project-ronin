import { ReactNode, ButtonHTMLAttributes } from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'glass';
  icon?: LucideIcon;
}

export default function Button({ children, variant = 'primary', icon: Icon, className = '', ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 active:scale-95";
  
  const variants = {
    primary: "bg-[var(--color-amber)] text-black hover:bg-amber-400 shadow-lg shadow-amber/20",
    secondary: "bg-transparent border-2 border-[var(--color-amber)] text-[var(--color-amber)] hover:bg-amber/10",
    glass: "glass-panel text-white hover:bg-[rgba(15,23,42,0.8)]"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
}
