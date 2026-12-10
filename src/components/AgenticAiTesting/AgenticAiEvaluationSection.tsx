import { Gem } from 'lucide-react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiEvaluationSection.module.css';

export type EvaluationCriterion = {
  area: string;
  measurement: string;
};

export type EvaluationMetric = {
  label: string;
  score: string;
  value: number;
};

export type EvaluationTableContent = {
  areaColumnHeading: string;
  measurementColumnHeading: string;
  criteria: EvaluationCriterion[];
};

export type IllustrativeEvaluationContent = {
  heading: string;
  description: string;
  metricColumnHeading: string;
  resultColumnHeading: string;
  metrics: EvaluationMetric[];
  disclaimer: string;
};

export type AgenticAiEvaluationSectionProps = {
  ariaLabel: string;
  title: string;
  highlight?: string;
  trailingText?: string;
  description: string;
  table: EvaluationTableContent;
  illustrativeEvaluation: IllustrativeEvaluationContent;
};

function EvaluationCriteriaTable({
  areaColumnHeading,
  measurementColumnHeading,
  criteria,
}: EvaluationTableContent) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">{areaColumnHeading}</th>
            <th scope="col">{measurementColumnHeading}</th>
          </tr>
        </thead>
        <tbody>
          {criteria.map((criterion) => (
            <tr key={criterion.area}>
              <th scope="row">{criterion.area}</th>
              <td>{criterion.measurement}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IllustrativeEvaluationCard({
  heading,
  description,
  metricColumnHeading,
  resultColumnHeading,
  metrics,
  disclaimer,
}: IllustrativeEvaluationContent) {
  return (
    <aside className={styles.exampleCard} aria-labelledby="illustrative-evaluation-title">
      <div className={styles.exampleHeader}>
        <Gem size={18} strokeWidth={1.8} aria-hidden="true" />
        <h3 id="illustrative-evaluation-title">{heading}</h3>
      </div>
      <div className={styles.exampleContent}>
        <p className={styles.exampleIntro}>
          {description}
        </p>

        <div className={styles.metricLabels} aria-hidden="true">
          <span>{metricColumnHeading}</span>
          <span>{resultColumnHeading}</span>
        </div>
        <ul className={styles.metrics}>
          {metrics.map((metric) => (
            <li key={metric.label}>
              <div className={styles.metricLine}>
                <span>{metric.label}</span>
                <strong>{metric.score}</strong>
              </div>
              <div className={styles.metricTrack} aria-label={`${metric.label}: ${metric.score}`}>
                <span style={{ width: `${metric.value}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.disclaimer}>
          {disclaimer}
        </p>
      </div>
    </aside>
  );
}

export default function AgenticAiEvaluationSection({
  ariaLabel,
  title,
  highlight,
  trailingText,
  description,
  table,
  illustrativeEvaluation,
}: AgenticAiEvaluationSectionProps) {
  return (
    <section className={styles.section} aria-label={ariaLabel}>
      <ContentWrapper>
        <SectionHeader
          title={title}
          highlight={highlight}
          trailingText={trailingText}
          description={description}
        />
        <div className={styles.content}>
          <EvaluationCriteriaTable {...table} />
          <IllustrativeEvaluationCard {...illustrativeEvaluation} />
        </div>
      </ContentWrapper>
    </section>
  );
}
