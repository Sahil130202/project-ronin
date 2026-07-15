import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div className={`glass-panel rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-amber/20 ${className}`}>
      {children}
    </div>
  );
}
