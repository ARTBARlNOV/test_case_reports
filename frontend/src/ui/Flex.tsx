import { ElementType, ReactNode } from 'react';

type FlexGap = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type FlexAlign = 'start' | 'center' | 'end' | 'stretch';
type FlexJustify = 'start' | 'center' | 'end' | 'between';

interface FlexProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  vertical?: boolean;
  wrap?: boolean;
  gap?: FlexGap;
  align?: FlexAlign;
  justify?: FlexJustify;
}

// Лёгкий flex-helper, вдохновлённый API компонента Flex из antd.
export function Flex({
  as,
  children,
  className,
  vertical = false,
  wrap = false,
  gap = 'md',
  align = 'stretch',
  justify = 'start',
}: FlexProps) {
  const Component = as ?? 'div';
  const classes = [
    'ui-flex',
    vertical ? 'ui-flex-vertical' : 'ui-flex-horizontal',
    wrap ? 'ui-flex-wrap' : '',
    `ui-gap-${gap}`,
    `ui-align-${align}`,
    `ui-justify-${justify}`,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return <Component className={classes}>{children}</Component>;
}
