import { ElementType, ReactNode } from 'react';

type LayoutVariant = 'page' | 'columns';
type LayoutGap = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface LayoutProps {
  as?: ElementType;
  variant?: LayoutVariant;
  gap?: LayoutGap;
  children: ReactNode;
  className?: string;
}

// Оставлен только для page-level раскладки: внешний контейнер и основной двухколоночный grid.
export function Layout({
  as,
  variant = 'page',
  gap = 'md',
  children,
  className,
}: LayoutProps) {
  const Component = as ?? 'div';
  const classes = className
    ? `ui-layout ui-layout-${variant} ui-gap-${gap} ${className}`
    : `ui-layout ui-layout-${variant} ui-gap-${gap}`;

  return <Component className={classes}>{children}</Component>;
}
