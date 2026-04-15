import { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

// Базовый примитив кнопки, который используется по экрану вместо разрозненных стилей.
export function Button({
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = className
    ? `ui-button ui-button-${variant} ${className}`
    : `ui-button ui-button-${variant}`;

  return (
    <button className={classes} type={type} {...rest}>
      {children}
    </button>
  );
}
