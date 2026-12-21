import Link from 'next/link';
import Button from '@/components/Common/Button/Button';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { caseStudies, type AboutCaseStudy } from './content/about';
import { canRender } from './placeholders';
import theme from './AboutTheme.module.css';
import styles from './AboutCaseStudiesSection.module.css';

/** Production: only cards with real data. Development: placeholders preview, with a warning. */
function isVisible(study: AboutCaseStudy): boolean {
  return (
    canRender(study.title, 'case study title') &&
    canRender(study.industry, 'case study industry') &&
    canRender(study.service, 'case study service') &&
    canRender(study.situation, 'case study situation') &&
    canRender(study.href, 'case study link')
  );
}

export function getVisibleCaseStudies(): AboutCaseStudy[] {
  return caseStudies.items.filter(isVisible);
}

export default function AboutCaseStudiesSection() {
  const items = getVisibleCaseStudies();
  if (items.length === 0) return null;

  const { heading, links } = caseStudies;
  const showViewAll = canRender(links.viewAll.href, 'View All Case Studies URL');
  const showClients = canRender(links.clients.href, 'Meet Our Clients URL');
  const showTestimonials = canRender(links.testimonials.href, 'Client Testimonials URL');

  return (
    <section id="case-studies" className={`${styles.section} ${theme.theme}`} aria-labelledby="case-studies-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader id="case-studies-heading" title={heading.title} highlight={heading.highlight} />

          <ul className={styles.grid}>
            {items.map((study) => {
              const showOutcome = canRender(study.outcome, `case study "${study.title}" outcome`);
              return (
                <li key={study.title} className={`${theme.cardBlack} ${styles.card}`}>
                  <p className={styles.tag}>
                    {study.industry} · {study.service}
                  </p>
                  <h3 className={styles.title}>{study.title}</h3>

                  <dl className={styles.details}>
                    <div className={styles.pair}>
                      <dt className={styles.situationLabel}>Situation</dt>
                      <dd className={styles.situation}>{study.situation}</dd>
                    </div>
                    {showOutcome && (
                      <div className={styles.pair}>
                        <dt className={styles.outcomeLabel}>What changed</dt>
                        <dd className={styles.outcome}>{study.outcome}</dd>
                      </div>
                    )}
                  </dl>

                  {/* The card's only link */}
                  <div className={styles.action}>
                    <Button href={study.href} variant="heroPrimary" size="content" className={styles.focusable}>
                      Read Full Case Study
                      <span className={styles.srOnly}>: {study.title}</span>
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>

          {(showViewAll || showClients || showTestimonials) && (
            <div className={styles.links}>
              {showViewAll && (
                <Button href={links.viewAll.href} variant="secondary" size="content" className={styles.focusable}>
                  {links.viewAll.label}
                </Button>
              )}
              {showClients && (
                <Link href={links.clients.href} className={`${styles.textLink} ${styles.focusable}`}>
                  {links.clients.label}
                </Link>
              )}
              {showTestimonials && (
                <Link href={links.testimonials.href} className={`${styles.textLink} ${styles.focusable}`}>
                  {links.testimonials.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </ContentWrapper>
    </section>
  );
}
