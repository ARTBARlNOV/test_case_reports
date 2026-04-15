import { ElementType, ReactNode } from 'react';

type CardVariant = 'hero' | 'panel' | 'soft' | 'notice';

interface CardProps {
  as?: ElementType;
  variant?: CardVariant;
  children: ReactNode;
  className?: string;
}

// Базовый surface-компонент для hero, панелей и более мягких вложенных карточек.
export function Card({
  as,
  variant = 'panel',
  children,
  className,
}: CardProps) {
  const Component = as ?? 'section';
  const classes = className
    ? `ui-card ui-card-${variant} ${className}`
    : `ui-card ui-card-${variant}`;

  return <Component className={classes}>{children}</Component>;
}
