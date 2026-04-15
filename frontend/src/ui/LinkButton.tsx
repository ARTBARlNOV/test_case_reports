import { AnchorHTMLAttributes, ReactNode } from 'react';

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

// Ссылка, оформленная как действие, для скачивания и похожих лёгких сценариев.
export function LinkButton({
  children,
  className,
  ...rest
}: LinkButtonProps) {
  const classes = className
    ? `ui-link-button ${className}`
    : 'ui-link-button';

  return (
    <a className={classes} {...rest}>
      {children}
    </a>
  );
}
