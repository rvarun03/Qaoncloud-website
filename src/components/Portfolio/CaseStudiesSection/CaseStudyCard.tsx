import Button from '@/components/Common/Button/Button';
import classes from './CaseStudyCard.module.css';

export interface CaseStudy {
  category: string;
  title: string;
  industry: string;
  challenge: string;
  approach: string;
  tools: string;
  outcome: string;
  href: string;
}

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const { category, title, industry, challenge, approach, tools, outcome, href } = caseStudy;

  return (
    <article className={classes.card}>
      <div className={classes.content}>
        <span className={classes.label}>{category}</span>
        <h3 className={classes.title}>{title}</h3>

        <div className={classes.body}>
          <span className={classes.industry}>Industry: {industry}</span>

          <dl className={classes.details}>
            <div className={classes.detail}>
              <dt className={classes.detailHeading}>Challenge</dt>
              <dd className={classes.detailText}>{challenge}</dd>
            </div>
            <div className={classes.detail}>
              <dt className={classes.detailHeading}>QA Approach</dt>
              <dd className={classes.detailText}>{approach}</dd>
            </div>
            <div className={classes.detail}>
              <dt className={classes.detailHeading}>Tools</dt>
              <dd className={classes.detailText}>{tools}</dd>
            </div>
            <div className={classes.detail}>
              <dt className={classes.label}>Outcome</dt>
              <dd className={classes.outcome}>{outcome}</dd>
            </div>
          </dl>
        </div>

        <div className={classes.action}>
          <Button href={href} variant="heroPrimary" size="content">
            Read the Full Case Study
          </Button>
        </div>
      </div>
    </article>
  );
}
