import { Sparkle } from 'lucide-react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { howWeWork } from './content/about';
import { canRender } from './placeholders';
import theme from './AboutTheme.module.css';
import surfaces from './AboutSurfaces.module.css';
import styles from './HowWeWorkSection.module.css';

export default function HowWeWorkSection() {
  const { heading, principles } = howWeWork;
  const visible = principles.filter(
    (principle) =>
      principle.confirmed &&
      canRender(principle.title, 'principle title') &&
      canRender(principle.description, `principle "${principle.title}"`),
  );

  return (
    <section id="how-we-work" className={`${styles.section} ${theme.theme}`} aria-labelledby="how-we-work-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader
            id="how-we-work-heading"
            title={heading.title}
            highlight={heading.highlight}
            description={heading.description}
          />

          {visible.length > 0 && (
            <ul className={styles.grid}>
              {visible.map((principle) => (
                <li key={principle.title} className={`${surfaces.header} ${styles.card}`}>
                  <span className={styles.icon} aria-hidden="true">
                    <Sparkle size={28} strokeWidth={1.5} />
                  </span>
                  <h3 className={styles.cardTitle}>{principle.title}</h3>
                  <p className={styles.cardDescription}>{principle.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </ContentWrapper>
    </section>
  );
}
