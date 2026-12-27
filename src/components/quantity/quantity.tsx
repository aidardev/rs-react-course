import { Button } from '../button/button';
import { Icon } from '../icon/icon';

import styles from './quantity.module.css';

interface QuantityProps {
  name: string;
  value: number;
  onChange: (quantity: number) => void;
}

export function Quantity({ name, value, onChange }: QuantityProps) {
  return (
    <fieldset className={styles.root} aria-label={'Quantity of ' + name}>
      <Button
        variant="quantity"
        disabled={value <= 1}
        aria-label={'Decrease quantity of ' + name}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" size="small" />
      </Button>
      <span className={styles.value}>{value}</span>
      <Button
        variant="quantity"
        aria-label={'Increase quantity of ' + name}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" size="small" />
      </Button>
    </fieldset>
  );
}
