import clsx from 'clsx';
import type { ComponentProps } from 'react';

import styles from './button.module.css';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'link';

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
};

export function Button({
  variant = 'primary',
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={clsx(styles.button, styles[variant], className)}>
      {children}
    </button>
  );
}
