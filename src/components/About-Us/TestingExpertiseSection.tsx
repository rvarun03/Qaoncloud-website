import Link from 'next/link';
import Chip from '@/components/Common/Chip/Chip';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { testingExpertise } from './content/about';
import theme from './AboutTheme.module.css';
import styles from './TestingExpertiseSection.module.css';

export default function TestingExpertiseSection() {
  const { heading, services, industries } = testingExpertise;

  return (
    <section id="services" className={`${styles.section} ${theme.theme}`} aria-labelledby="services-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader
            id="services-heading"
            title={heading.title}
            highlight={heading.highlight}
            description={heading.description}
          />

          <ul className={styles.grid}>
            {services.map((service) => (
              <li
                key={service.title}
                className={`${theme.cardBlack} ${styles.card} ${service.href ? styles.linked : ''}`}
              >
                <h3 className={styles.cardTitle}>
                  {service.href ? (
                    // The only link in the card; its ::after makes the whole card clickable.
                    <Link href={service.href} className={styles.cardLink}>
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>
                <p className={styles.cardDescription}>{service.description}</p>
                {service.href && (
                  <span className={styles.learnMore} aria-hidden="true">
                    Learn more →
                  </span>
                )}
              </li>
            ))}
          </ul>

          <div className={styles.industries}>
            <p className={styles.industriesLabel}>{industries.label}</p>
            <ul className={styles.chips}>
              {industries.items.map((item) => (
                <li key={item}>
                  <Chip label={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
