import type { ReactNode } from 'react';
import styles from './InfoCard.module.css';

export interface InfoCardProps {
  icon: ReactNode;
  heading: string;
  description: string;
}

export default function InfoCard({ icon, heading, description }: InfoCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        {icon}
      </div>
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.description}>{description}</p>
    </article>
  );
}
