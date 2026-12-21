import type { Fact } from './content/about';
import styles from './FactList.module.css';

type FactListProps = {
  title: string;
  titleId: string;
  facts: Fact[];
  /** Internal note, shown in development only. */
  footnote?: string;
  className?: string;
};

const isDev = process.env.NODE_ENV !== 'production';

export default function FactList({ title, titleId, facts, footnote, className }: FactListProps) {
  const rows = facts.filter((fact) => fact.value.trim() !== '');

  return (
    <div role="group" aria-labelledby={titleId} className={`${styles.factList} ${className ?? ''}`}>
      <h3 id={titleId} className={styles.title}>
        {title}
      </h3>

      <dl className={styles.list}>
        {rows.map((fact) => (
          <div key={fact.label} className={styles.row}>
            <dt className={styles.label}>{fact.label}</dt>
            <dd className={styles.value}>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {footnote && isDev && <p className={styles.footnote}>{footnote}</p>}
    </div>
  );
}
