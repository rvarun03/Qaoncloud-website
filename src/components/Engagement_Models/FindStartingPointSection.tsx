import Link from 'next/link';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import Button from '@/components/Common/Button/Button';
import theme from '@/components/About-Us/AboutTheme.module.css';
import surfaces from '@/components/About-Us/AboutSurfaces.module.css';
import { findStartingPoint, type StartingPointCard } from './content/engagement_models';
import styles from './FindStartingPointSection.module.css';

const HEADING_ID = 'starting-point-heading';

type Variant = 'black' | 'blue';

/* Same surfaces as "Choose the engagement":
   black = AgenticAiTestingSection card, blue = header background. */
const surfaceClass: Record<Variant, string> = {
  black: theme.cardBlack,
  blue: `${surfaces.header} ${styles.blue}`,
};

/** No space before text that starts with punctuation (", with us…"). */
function joinRest(rest: string) {
  if (!rest) return '';
  return /^[,.;:]/.test(rest) ? rest : ` ${rest}`;
}

function SituationCard({ card }: { card: StartingPointCard }) {
  return (
    <li className={`${styles.card} ${surfaceClass.black}`}>
      <p className={styles.quote}>
        <span aria-hidden="true">“</span>
        {card.situation}
        <span aria-hidden="true">”</span>
      </p>
      <p className={styles.answer}>
        <span className={styles.arrow} aria-hidden="true">→</span>
        <span>
          <Link href={card.href} className={`${styles.model} ${styles.focusable}`}>
            {card.highlight}
          </Link>
          {joinRest(card.rest)}
        </span>
      </p>
    </li>
  );
}

export default function FindStartingPointSection() {
  const { sectionId, heading, cards, banner } = findStartingPoint;
  const visibleCards = cards.filter((card) => card.confirmed);

  return (
    <section
      id={sectionId}
      className={`${styles.section} ${theme.theme}`}
      aria-labelledby={HEADING_ID}
    >
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader
            id={HEADING_ID}
            title={heading.title}
            highlight={heading.highlight}
            description={heading.description}
          />

          {visibleCards.length > 0 && (
            <ul className={styles.grid}>
              {visibleCards.map((card) => (
                <SituationCard key={card.situation} card={card} />
              ))}
            </ul>
          )}

          <div className={`${surfaceClass.blue} ${styles.banner}`}>
            <p className={styles.bannerText}>
              <strong className={styles.bannerLead}>{banner.lead}</strong> {banner.text}
            </p>
            <Button
              href={banner.button.href}
              variant="heroPrimary"
              size="content"
              className={`${styles.bannerButton} ${styles.focusable}`}
            >
              {banner.button.label}
            </Button>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
