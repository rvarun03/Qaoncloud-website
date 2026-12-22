import Link from 'next/link';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import Button from '@/components/Common/Button/Button';
import theme from '@/components/About-Us/AboutTheme.module.css';
import surfaces from '@/components/About-Us/AboutSurfaces.module.css';
import { canRender } from '@/components/About-Us/placeholders';
import {
  engagementOptions,
  type EngagementModel,
  type EngagementVariant,
} from './content/engagement_models';
import styles from './EngagementOptionsSection.module.css';

const HEADING_ID = 'engagement-options-heading';

/* Card surfaces come from the About constants:
   black = AgenticAiTestingSection card, blue = header background. */
const surfaceClass: Record<EngagementVariant, string> = {
  black: theme.cardBlack,
  blue: `${surfaces.header} ${styles.cardBlue}`,
};

/* "primary" maps to the site's blue button (heroPrimary), per the project rules. */
const buttonVariant = {
  primary: 'heroPrimary',
  secondary: 'secondary',
} as const;

function ModelCard({ model }: { model: EngagementModel }) {
  const details = model.details.filter((detail) =>
    canRender(detail.value, `${model.title} / ${detail.term}`)
  );

  return (
    <li
      className={`${styles.card} ${surfaceClass[model.variant]} ${
        model.variant === 'blue' ? styles.featured : ''
      }`}
    >
      <div className={styles.cardBody}>
        <p className={styles.label}>{model.label}</p>
        <h3 className={styles.title}>{model.title}</h3>
        <p className={styles.tagline}>{model.tagline}</p>
        <hr className={styles.rule} aria-hidden="true" />
        <dl className={styles.details}>
          {details.map((detail) => (
            <div key={detail.term} className={styles.detail}>
              <dt className={styles.term}>{detail.term}</dt>
              <dd className={styles.value}>{detail.value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.action}>
          <Button
            href={model.button.href}
            variant={buttonVariant[model.button.variant]}
            size="content"
            className={styles.focusable}
          >
            {model.button.label}
          </Button>
        </div>
      </div>
    </li>
  );
}

export default function EngagementOptionsSection() {
  const { heading, models, managedService } = engagementOptions;

  return (
    <section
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

          <ul className={styles.grid}>
            {models.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </ul>

          {managedService.enabled && (
            <div className={`${theme.cardBlack} ${styles.strip}`}>
              <div className={styles.stripText}>
                <p className={styles.label}>{managedService.label}</p>
                <h3 className={styles.stripTitle}>{managedService.title}</h3>
                <p className={styles.stripDescription}>{managedService.text}</p>
              </div>
              <Link
                href={managedService.link.href}
                className={`${styles.stripLink} ${styles.focusable}`}
              >
                {managedService.link.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </ContentWrapper>
    </section>
  );
}
