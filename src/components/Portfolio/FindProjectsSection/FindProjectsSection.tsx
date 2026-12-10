import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import Chip from '@/components/Common/Chip/Chip';
import classes from './FindProjectsSection.module.css';

export interface ChipGroup {
  heading: string;
  chips: string[];
}

interface FindProjectsSectionProps {
  title: string;
  highlight?: string;
  description?: string;
  groups: ChipGroup[];
  ariaLabel?: string;
}

export default function FindProjectsSection({
  title,
  highlight,
  description,
  groups,
  ariaLabel,
}: FindProjectsSectionProps) {
  return (
    <section className={classes.section} aria-label={ariaLabel}>
      <ContentWrapper>
        <SectionHeader title={title} highlight={highlight} description={description} />
        <div className={classes.groups}>
          {groups.map((group) => (
            <div key={group.heading} className={classes.group}>
              <h3 className={classes.groupHeading}>{group.heading}</h3>
              <ul className={classes.chipList}>
                {group.chips.map((chip) => (
                  <li key={chip}>
                    <Chip label={chip} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
