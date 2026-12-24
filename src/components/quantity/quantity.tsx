import { Button } from '../button/button';
import { Icon } from '../icon/icon';

import styles from './quantity.module.css';

interface QuantityProps {
  name: string;
  value: number;
  decreaseDisabled?: boolean;
}

export function Quantity({ name, value, decreaseDisabled }: QuantityProps) {
  return (
    <fieldset className={styles.root} aria-label={'Quantity of ' + name}>
      <Button
        variant="quantity"
        disabled={decreaseDisabled}
        aria-label={'Decrease quantity of ' + name}
      >
        <Icon name="minus" size="small" />
      </Button>
      <span className={styles.value}>{value}</span>
      <Button variant="quantity" aria-label={'Increase quantity of ' + name}>
        <Icon name="plus" size="small" />
      </Button>
    </fieldset>
  );
}
