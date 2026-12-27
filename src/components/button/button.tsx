import type { ComponentPropsWithoutRef } from 'react';

import styles from './button.module.css';
import shared from '@/styles/shared.module.css';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'icon' | 'quantity' | 'add';
};

export function Button({ variant = 'icon', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${shared.control} ${styles.root} ${className}`}
      data-variant={variant}
      {...props}
    />
  );
}
