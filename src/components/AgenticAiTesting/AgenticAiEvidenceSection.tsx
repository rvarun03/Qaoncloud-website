import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiEvidenceSection.module.css';

export interface EvidenceCard {
  heading: string;
  description: string;
}

export type AgenticAiEvidenceSectionProps = {
  title: string;
  highlight?: string;
  trailingText?: string;
  cards: EvidenceCard[];
  ariaLabel: string;
};

export default function AgenticAiEvidenceSection({
  title,
  highlight,
  trailingText,
  cards,
  ariaLabel,
}: AgenticAiEvidenceSectionProps) {
  return (
    <section className={styles.section} aria-label={ariaLabel}>
      <ContentWrapper>
        <SectionHeader
          title={title}
          highlight={highlight}
          trailingText={trailingText}
        />

        <div className={styles.grid}>
          {cards.map((card) => (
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
