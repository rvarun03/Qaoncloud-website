import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiEvidenceSection.module.css';

interface EvidenceCard {
  heading: string;
  description: string;
}

const evidenceCards: EvidenceCard[] = [
  {
    heading: 'Agent test scenarios',
    description:
      'Structured test cases covering tool selection, argument validation, multi-step execution, context management, and edge cases. Each scenario is mapped to its expected behaviour.',
  },
  {
    heading: 'Tool calling validation reports',
    description:
      'Tool selection accuracy, argument correctness, response interpretation, and failure handling. Clear evidence of where agent-tool interactions go wrong.',
  },
  {
    heading: 'Workflow execution reports',
    description:
      'Step-by-step execution traces showing decisions, tool calls, intermediate outputs, failed steps, retries, and final task completion.',
  },
  {
    heading: 'Safety and security assessment',
    description:
      'Findings covering prompt injection, permission violations, sensitive data exposure, unauthorised actions, and guardrail effectiveness.',
  },
  {
    heading: 'Agent evaluation dashboards',
    description:
      'Task success rate, tool call accuracy, workflow completion, recovery rate, safety violations, and evaluation trends across test cycles.',
  },
  {
    heading: 'Recommendations and improvement roadmap',
    description:
      'Prioritised findings with reproducible scenarios, risk assessment, and recommendations to improve agent reliability and safety.',
  },
];

export default function AgenticAiEvidenceSection() {
  return (
    <section className={styles.section} aria-label="Evidence you can act on">
      <ContentWrapper>
        <SectionHeader
          title=""
          highlight="Evidence"
          trailingText="you can act on."
        />

        <div className={styles.grid}>
          {evidenceCards.map((card) => (
            <article key={card.heading} className={styles.card}>
              <h3>{card.heading}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
