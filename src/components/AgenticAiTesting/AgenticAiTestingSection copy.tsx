import { TriangleAlert } from 'lucide-react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import InfoCard, { type InfoCardProps } from '@/components/Common/InfoCard/InfoCard';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiTestingSection.module.css';

const agenticAiTestingCards: InfoCardProps[] = [
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: 'Tool calls are unpredictable',
    description:
      'Your agent has access to APIs, databases, browsers, and external services. But does it select the right tool, pass the correct arguments, and handle the response properly? A single incorrect tool call can compromise the entire task.',
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: 'Multi-step workflows break silently',
    description:
      'An agent might need to research information, validate it, update a database, and notify a user. Every step depends on the previous one. One incorrect decision can send the entire workflow off track.',
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Safety checks aren't always enough",
    description:
      'What happens when an agent receives a malicious instruction, encounters sensitive information, or attempts an action outside its permissions? Without systematic testing, safety gaps remain hidden until real users encounter them.',
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "You can't trust an answer just because it sounds right",
    description:
      "An agent can produce a confident final response even after making incorrect decisions along the way. Without evaluating its actions, tool usage, intermediate outputs, and final results, you're testing only half the system.",
  },
];

export default function AgenticAiTestingSection() {
  return (
    <section className={styles.section} aria-label="Agentic AI testing challenges">
      <ContentWrapper>
        <div className={styles.header}>
          <SectionHeader
            title="Your AI agent passed the demo. What happens when it"
            highlight="acts on its own?"
            description="Your agent understood the prompt. It generated a response. The demo looked perfect. Then a real user asked it to complete a task involving multiple tools, conflicting information, and an unexpected error. It called the wrong API, skipped a validation step, and returned a result that looked convincing but was completely wrong."
          />
          <p className={styles.problemStatement}>
            That&apos;s the problem with testing agentic AI like a chatbot.
          </p>
        </div>

        <div className={styles.grid}>
          {agenticAiTestingCards.map((card) => (
            <InfoCard key={card.heading} {...card} />
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
