/**
 * @belentani/ui — Shared React Components & Design Tokens
 * Offline-first, no CDN, TypeScript strict
 */

export { cn } from './lib/utils';
export { default as styles } from './styles/global.css';

// Components
export { Button } from './components/Button';
export { Card } from './components/Card';
export { Badge } from './components/Badge';
export { Input } from './components/Input';
export { Container } from './components/Container';
export { Glass } from './components/Glass';
export { GradientText } from './components/GradientText';

// Hooks
export { useMediaQuery } from './hooks/useMediaQuery';
export { useReducedMotion } from './hooks/useReducedMotion';

// Types
export type { ButtonProps } from './components/Button';
export type { CardProps } from './components/Card';
export type { BadgeProps } from './components/Badge';
export type { InputProps } from './components/Input';
export type { ContainerProps } from './components/Container';
export type { GlassProps } from './components/Glass';