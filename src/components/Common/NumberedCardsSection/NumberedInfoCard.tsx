import styles from './NumberedInfoCard.module.css';

export interface NumberedInfoCardProps {
  number: string;
  heading: string;
  description: string;
  footerText?: string;
}

export default function NumberedInfoCard({
  number,
  heading,
  description,
  footerText,
}: NumberedInfoCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.number}>{number}</p>
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.description}>{description}</p>
      {footerText && <p className={styles.footer}>{footerText}</p>}
    </article>
  );
}
