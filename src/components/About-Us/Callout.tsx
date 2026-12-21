import type { ReactNode } from 'react';
import styles from './Callout.module.css';

type CalloutProps = {
  children: ReactNode;
  /** "header" = the About-us header (PageHeader) background: gradient + speckle layer. */
  tone?: 'header';
  /** Accent-blue bar on the left. */
  accent?: boolean;
  className?: string;
};

export default function Callout({ children, tone = 'header', accent = true, className }: CalloutProps) {
  return (
    <blockquote className={`${styles.callout} ${styles[tone]} ${className ?? ''}`}>
      {accent && <span className={styles.accent} aria-hidden="true" />}
      <p className={styles.text}>{children}</p>
    </blockquote>
  );
}
