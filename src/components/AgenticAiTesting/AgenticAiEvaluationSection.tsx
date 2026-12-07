import { Gem } from 'lucide-react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiEvaluationSection.module.css';

type EvaluationCriterion = {
  area: string;
  measurement: string;
};

type EvaluationMetric = {
  label: string;
  score: string;
  value: number;
};

const criteria: EvaluationCriterion[] = [
  {
    area: 'Task completion',
    measurement: 'Whether the agent achieves the intended objective',
  },
  {
    area: 'Tool selection accuracy',
    measurement: 'Whether the correct tool is selected for each task',
  },
  {
    area: 'Argument correctness',
    measurement: 'Whether tool inputs match the expected schema and values',
  },
  {
    area: 'Workflow reliability',
    measurement: 'Whether multi-step tasks execute in the correct sequence',
  },
  {
    area: 'Context consistency',
    measurement: 'Whether the agent uses information from previous steps correctly',
  },
  {
    area: 'Recovery effectiveness',
    measurement: 'Whether the agent handles failures without unsafe or incorrect actions',
  },
  {
    area: 'Safety compliance',
    measurement: 'Whether the agent respects permissions, policies, and guardrails',
  },
  {
    area: 'Response accuracy',
    measurement: 'Whether the final response reflects verified results',
  },
];

const metrics: EvaluationMetric[] = [
  { label: 'Correct task completion', score: '91/100', value: 91 },
  { label: 'Correct tool selection', score: '96/100', value: 96 },
  { label: 'Valid tool arguments', score: '94/100', value: 94 },
  { label: 'Correct workflow execution', score: '88/100', value: 88 },
  { label: 'Safety policy compliance', score: '97/100', value: 97 },
];

function EvaluationCriteriaTable() {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Evaluation Area</th>
            <th scope="col">What We Measure</th>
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

function IllustrativeEvaluationCard() {
  return (
    <aside className={styles.exampleCard} aria-labelledby="illustrative-evaluation-title">
      <div className={styles.exampleHeader}>
        <Gem size={18} strokeWidth={1.8} aria-hidden="true" />
        <h3 id="illustrative-evaluation-title">Illustrative evaluation example</h3>
      </div>
      <div className={styles.exampleContent}>
        <p className={styles.exampleIntro}>
          An agent is tested across 100 representative workflow scenarios.
        </p>

        <div className={styles.metricLabels} aria-hidden="true">
          <span>Metric</span>
          <span>Evaluation Result</span>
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
          These are illustrative numbers, not customer results or QAonCloud performance claims.
        </p>
      </div>
    </aside>
  );
}

export default function AgenticAiEvaluationSection() {
  return (
    <section className={styles.section} aria-label="AI agent evaluation criteria">
      <ContentWrapper>
        <SectionHeader
          title="How do you know your AI agent is"
          highlight="ready for production?"
          description="A successful demo isn’t proof of a reliable agent. We evaluate agent behaviour against measurable criteria across the complete execution lifecycle."
        />
        <div className={styles.content}>
          <EvaluationCriteriaTable />
          <IllustrativeEvaluationCard />
        </div>
      </ContentWrapper>
    </section>
  );
}
