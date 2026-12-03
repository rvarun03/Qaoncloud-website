import { CircleCheck } from 'lucide-react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import InfoCard, { type InfoCardProps } from '@/components/Common/InfoCard/InfoCard';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiTestingSection.module.css';

const validationCards: InfoCardProps[] = [
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Tool calling that does what it's supposed to",
    description:
      'We validate whether agents select the correct tools, construct accurate arguments, interpret tool responses, and handle failed or unexpected calls. Every interaction is tested against the intended task and expected behaviour.',
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: 'Multi-step workflows that stay on track',
    description:
      'We test complete agent workflows, including planning, execution, decision-making, retries, and task completion. When a step fails, we check whether the agent recovers, adapts, or stops appropriately.',
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: 'Safety checks built into agent behaviour',
    description:
      "We test permission boundaries, prompt injection resistance, sensitive data handling, action approvals, and policy compliance. The goal is to prevent agents from taking actions they shouldn't.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: 'Outcomes you can measure',
    description:
      "We track task completion accuracy, tool selection accuracy, argument correctness, workflow reliability, policy violations, and recovery behaviour. You'll know where your agents perform well — and where they need improvement.",
  },
];

export default function AgenticAiValidationSection() {
  return (
    <section className={styles.section} aria-label="Agentic AI testing validation">
      <ContentWrapper>
        <div className={styles.header}>
          <SectionHeader
            title="Agentic AI testing."
            highlight="Validate every decision,"
            trailingText="not just the final answer."
            description="We test how your AI agents think through tasks, interact with tools, manage context, and execute actions. From the first tool call to the final response, every critical step is validated."
          />
        </div>

        <div className={styles.grid}>
          {validationCards.map((card) => (
            <InfoCard key={card.heading} {...card} accentColor="#00FF59" />
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
