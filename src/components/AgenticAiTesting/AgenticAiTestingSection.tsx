import type { ReactNode } from 'react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import InfoCard, { type InfoCardProps } from '@/components/Common/InfoCard/InfoCard';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import styles from './AgenticAiTestingSection.module.css';

export type AgenticAiTestingSectionProps = {
  title: string;
  highlight?: string;
  trailingText?: string;
  description?: ReactNode;
  problemStatement?: ReactNode;
  cards: InfoCardProps[];
  ariaLabel: string;
  accentColor?: string;
};

export default function AgenticAiTestingSection({
  title,
  highlight,
  trailingText,
  description,
  problemStatement,
  cards,
  ariaLabel,
  accentColor,
}: AgenticAiTestingSectionProps) {
  return (
    <section className={styles.section} aria-label={ariaLabel}>
      <ContentWrapper>
        <div className={styles.header}>
          <SectionHeader
            title={title}
            highlight={highlight}
            trailingText={trailingText}
            description={description}
          />
          {problemStatement && <p className={styles.problemStatement}>{problemStatement}</p>}
        </div>

        <div className={styles.grid}>
          {cards.map((card) => (
            <InfoCard key={card.heading} {...card} accentColor={accentColor ?? card.accentColor} />
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
