import type { ReactNode } from 'react';

const VARIANTS = {
  neutral: 'bg-mist text-ink',
  info: 'bg-sky text-navy',
  success: 'bg-success text-white',
  warning: 'bg-gold text-ink',
  error: 'bg-signal text-white',
} as const;

export type BadgeVariant = keyof typeof VARIANTS;

/** Shared accessible status badge, themed through design tokens. */
export function Badge({
  variant = 'neutral',
  children,
  className = '',
}: {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center rounded-control px-2 py-1 text-xs font-bold ${VARIANTS[variant]} ${className}`}>
      {children}
    </span>
  );
}
