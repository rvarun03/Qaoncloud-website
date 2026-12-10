import type { CSSProperties, ReactNode } from 'react';
import styles from './InfoCard.module.css';

export interface InfoCardProps {
  icon: ReactNode;
  heading: string;
  description: string;
  accentColor?: string;
}

export default function InfoCard({ icon, heading, description, accentColor }: InfoCardProps) {
  const style = accentColor
    ? ({ '--card-accent-color': accentColor } as CSSProperties)
    : undefined;

  return (
    <article className={styles.card} style={style}>
      <div className={styles.icon}>
        {icon}
      </div>
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.description}>{description}</p>
    </article>
  );
}
