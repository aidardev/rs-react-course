import { useState } from 'react';

import { Button } from '../button/button';

import styles from './header.module.css';

export function Header() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test Error Boundary');
  }

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Weather</h1>
      <Button variant="ghost" onClick={() => setShouldThrow(true)}>
        Test error
      </Button>
    </header>
  );
}
