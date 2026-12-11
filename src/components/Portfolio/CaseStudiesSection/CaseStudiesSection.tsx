import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import CaseStudyCard, { type CaseStudy } from './CaseStudyCard';
import classes from './CaseStudiesSection.module.css';

export type { CaseStudy };

interface CaseStudiesSectionProps {
  title: string;
  highlight?: string;
  description?: string;
  caseStudies: CaseStudy[];
  ariaLabel?: string;
}

export default function CaseStudiesSection({
  title,
  highlight,
  description,
  caseStudies,
  ariaLabel,
}: CaseStudiesSectionProps) {
  return (
    <section className={classes.section} aria-label={ariaLabel}>
      <ContentWrapper>
        <SectionHeader title={title} highlight={highlight} description={description} />
        <ul className={classes.grid}>
          {caseStudies.map((caseStudy) => (
            <li key={caseStudy.title} className={classes.item}>
              <CaseStudyCard caseStudy={caseStudy} />
            </li>
          ))}
        </ul>
      </ContentWrapper>
    </section>
  );
}
