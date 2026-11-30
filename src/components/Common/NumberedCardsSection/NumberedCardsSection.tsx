import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import NumberedInfoCard, { type NumberedInfoCardProps } from './NumberedInfoCard';
import styles from './NumberedCardsSection.module.css';

interface NumberedCardsSectionProps {
  heading: string;
  highlightedHeading?: string;
  cards: NumberedInfoCardProps[];
}

export default function NumberedCardsSection({
  heading,
  highlightedHeading,
  cards,
}: NumberedCardsSectionProps) {
  return (
    <section className={styles.section}>
      <ContentWrapper>
        <SectionHeader title={heading} highlight={highlightedHeading} />
        <div className={styles.grid}>
          {cards.map((card) => (
            <NumberedInfoCard key={`${card.number}-${card.heading}`} {...card} />
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
