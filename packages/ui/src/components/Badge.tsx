import { HTMLAttributes, forwardRef } from 'react';

import { cn } from '../lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-[rgba(0,240,255,0.15)] text-[var(--color-primary)] border border-[var(--color-primary-dim)]',
      accent: 'bg-[rgba(255,45,117,0.15)] text-[var(--color-accent)] border border-[var(--color-accent-dim)]',
      secondary: 'bg-[var(--color-border)] text-[var(--color-muted)] border border-[var(--color-border)]',
      success: 'bg-[rgba(34,197,94,0.15)] text-[var(--color-success)] border border-[var(--color-success)]',
      warning: 'bg-[rgba(245,158,11,0.15)] text-[var(--color-warning)] border border-[var(--color-warning)]',
      error: 'bg-[rgba(239,68,68,0.15)] text-[var(--color-error)] border border-[var(--color-error)]',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-sm',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';