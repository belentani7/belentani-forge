import { HTMLAttributes, forwardRef } from 'react';

import { cn } from '../lib/utils';

export interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'accent' | 'full';
}

export const GradientText = forwardRef<HTMLSpanElement, GradientTextProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dim)]',
      accent: 'bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dim)]',
      full: 'bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-primary)]',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-block bg-clip-text text-transparent',
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

GradientText.displayName = 'GradientText';