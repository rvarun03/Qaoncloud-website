import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import classes from './ResultsStatsSection.module.css';

export interface ResultStat {
  value: string;
  label: string;
}

interface ResultsStatsSectionProps {
  title: string;
  highlight?: string;
  description?: string;
  stats: ResultStat[];
  ariaLabel?: string;
}

export default function ResultsStatsSection({
  title,
  highlight,
  description,
  stats,
  ariaLabel,
}: ResultsStatsSectionProps) {
  return (
    <section className={classes.section} aria-label={ariaLabel}>
      <ContentWrapper>
        <SectionHeader title={title} highlight={highlight} description={description} />
        <div className={classes.card}>
          <ul className={classes.statsGrid}>
            {stats.map((stat) => (
              <li key={stat.label} className={classes.stat}>
                <p className={classes.value}>{stat.value}</p>
                <p className={classes.label}>{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </ContentWrapper>
    </section>
  );
}
