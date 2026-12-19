import type { ReactNode } from 'react';
import styles from './info.module.css';
import portal from '@/assets/portal.svg';

interface InfoProps {
  title: string;
  children?: ReactNode;
}

export function Info({ title, children }: InfoProps) {
  return (
    <section className={styles.root}>
      <img className={styles.art} src={portal} alt="" width={520} height={214} />
      <h1 className={styles.heading} tabIndex={-1}>
        {title}
      </h1>
      {children}
    </section>
  );
}
