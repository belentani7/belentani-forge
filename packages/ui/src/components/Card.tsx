import { HTMLAttributes, forwardRef } from 'react';

import { cn } from '../lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'strong';
  hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = true, children, ...props }, ref) => {
    const variants = {
      default: 'bg-[var(--color-bg)] border border-[var(--color-border)]',
      glass: 'glass',
      strong: 'glass-strong',
    };

    const hoverStyles = hover
      ? 'transition-all duration-150 hover:border-[var(--color-primary-dim)] hover:shadow-[var(--shadow-md)]'
      : '';

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-[var(--radius-lg)] p-6',
          variants[variant],
          hoverStyles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';