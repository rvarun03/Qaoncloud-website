import type { StoryStat } from './content/about';
import theme from './AboutTheme.module.css';
import styles from './FactStrip.module.css';

type FactStripProps = {
  stats: StoryStat[];
  className?: string;
};

/** One black card, equal columns split by 1px dividers. Re-flows to the number of stats. */
export default function FactStrip({ stats, className }: FactStripProps) {
  if (stats.length === 0) return null;
  const columns = Math.min(stats.length, 4);

  return (
    <dl className={`${theme.cardBlack} ${styles.strip} ${styles[`cols${columns}`]} ${className ?? ''}`}>
      {stats.map((stat) => (
        // <dt> label + <dd> value in source order; shown value-first.
        <div key={stat.label} className={styles.item}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
