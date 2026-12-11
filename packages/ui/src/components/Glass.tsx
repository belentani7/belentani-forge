import { HTMLAttributes, forwardRef } from 'react';

import { cn } from '../lib/utils';

export interface GlassProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: 'default' | 'strong';
}

export const Glass = forwardRef<HTMLDivElement, GlassProps>(
  ({ className, intensity = 'default', children, ...props }, ref) => {
    const intensities = {
      default: 'glass',
      strong: 'glass-strong',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-[var(--radius-lg)]',
          intensities[intensity],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Glass.displayName = 'Glass';