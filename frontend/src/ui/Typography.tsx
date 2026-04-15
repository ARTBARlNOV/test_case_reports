import { ElementType, ReactNode } from 'react';

type TypographyVariant =
  | 'eyebrow'
  | 'display'
  | 'sectionTitle'
  | 'cardTitle'
  | 'body'
  | 'muted'
  | 'caption'
  | 'statLabel'
  | 'statValue';

interface TypographyProps {
  as?: ElementType;
  variant: TypographyVariant;
  children: ReactNode;
  className?: string;
}

const variantClassMap: Record<TypographyVariant, string> = {
  eyebrow: 'ui-text ui-text-eyebrow',
  display: 'ui-text ui-text-display',
  sectionTitle: 'ui-text ui-text-section-title',
  cardTitle: 'ui-text ui-text-card-title',
  body: 'ui-text ui-text-body',
  muted: 'ui-text ui-text-muted',
  caption: 'ui-text ui-text-caption',
  statLabel: 'ui-text ui-text-stat-label',
  statValue: 'ui-text ui-text-stat-value',
};

// Держит семантику текста и визуальную шкалу через именованные variant'ы, а не через произвольные классы.
export function Typography({
  as,
  variant,
  children,
  className,
}: TypographyProps) {
  const Component = as ?? 'p';
  const classes = className
    ? `${variantClassMap[variant]} ${className}`
    : variantClassMap[variant];

  return <Component className={classes}>{children}</Component>;
}
