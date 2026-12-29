import type { ReactNode } from 'react';

interface PlaceholderBoxProps {
  label: string;
  children?: ReactNode;
  className?: string;
}

export function PlaceholderBox({ label, children, className = '' }: PlaceholderBoxProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center ${className}`}
    >
      <p className="text-sm text-slate-400">{label}</p>
      {children}
    </div>
  );
}
