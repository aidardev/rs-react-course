import type { ReactNode } from 'react';

import styles from './info.module.css';

type InfoProps = {
  title: string;
  children: ReactNode;
};

export function Info({ title, children }: InfoProps) {
  return (
    <article className={styles.root}>
      <h1 className={styles.title}>{title}</h1>
      {children}
    </article>
  );
}
