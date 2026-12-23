import Image from 'next/image';
import Button from '@/components/Common/Button/Button';
import Chip from '@/components/Common/Chip/Chip';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { team, type Leader } from './content/about';
import { canRender, isDev, showPlaceholders } from './placeholders';
import theme from './AboutTheme.module.css';
import surfaces from './AboutSurfaces.module.css';
import styles from './LeadershipSection.module.css';

/** Unapproved leaders render in development, and in production while showPlaceholders is true. */
function isVisibleLeader(leader: Leader): boolean {
  if (!leader.approved) {
    if (!isDev && !showPlaceholders) return false;
    if (isDev) console.warn(`[About-us] Leader "${leader.name}" is not approved (hidden in production when showPlaceholders is false)`);
  }
  return canRender(leader.name, 'leader name') && canRender(leader.title, 'leader title');
}

function Silhouette() {
  return (
    <svg className={styles.silhouette} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="78" r="42" fill="currentColor" />
      <path d="M18 200c0-50 37-78 82-78s82 28 82 78z" fill="currentColor" />
    </svg>
  );
}

function LeaderCard({ leader }: { leader: Leader }) {
  const expertise = leader.expertise.filter((item) => canRender(item, `${leader.name} expertise`));

  return (
    <li className={`${theme.cardBlack} ${styles.leaderCard}`}>
      <div className={styles.headshot}>
        {leader.photo ? (
          <Image
            src={leader.photo}
            alt={`${leader.name}, ${leader.title} at QAonCloud`}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
            className={styles.photo}
          />
        ) : (
          <div className={`${surfaces.header} ${styles.photoFallback}`} aria-hidden="true">
            <Silhouette />
          </div>
        )}
      </div>

      <h3 className={styles.name}>{leader.name}</h3>
      <p className={styles.jobTitle}>{leader.title}</p>
      {canRender(leader.bio, `${leader.name} bio`) && <p className={styles.bio}>{leader.bio}</p>}

      <div className={styles.divider} aria-hidden="true" />

      {canRender(leader.years, `${leader.name} years`) && (
        <p className={styles.years}>{leader.years} years in QA and testing</p>
      )}

      {expertise.length > 0 && (
        <ul className={styles.smallChips} aria-label="Expertise">
          {expertise.map((item, index) => (
            <li key={`${item}-${index}`} className={styles.smallChip}>
              {item}
            </li>
          ))}
        </ul>
      )}

      {canRender(leader.certifications, `${leader.name} certifications`) && (
        <p className={styles.certifications}>Certifications: {leader.certifications}</p>
      )}

      {canRender(leader.linkedin, `${leader.name} LinkedIn`) && (
        <a
          href={leader.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkedin}
          aria-label={`${leader.name} on LinkedIn (opens in a new tab)`}
        >
          LinkedIn →
        </a>
      )}
    </li>
  );
}

export default function LeadershipSection() {
  const { heading, leaders, stats, areas, buttons } = team;

  const visibleLeaders = leaders.filter(isVisibleLeader);
  const columns = Math.min(Math.max(visibleLeaders.length, 1), 4);
  const showStats = stats.every((stat) => canRender(stat.value, `team stat "${stat.label}"`));
  const showMeetTeam = canRender(buttons.meetFullTeam.href, 'Meet the Full Team URL');
  const showJoinTeam = canRender(buttons.joinTeam.href, 'Join Our Team URL');

  return (
    <section id="team" className={`${styles.section} ${theme.theme}`} aria-labelledby="team-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader id="team-heading" title={heading.title} highlight={heading.highlight} />

          {visibleLeaders.length > 0 && (
            <ul className={`${styles.leaderGrid} ${styles[`cols${columns}`]}`}>
              {visibleLeaders.map((leader, index) => (
                <LeaderCard key={`${leader.name}-${index}`} leader={leader} />
              ))}
            </ul>
          )}

          {showStats && (
            <ul className={`${theme.cardBlack} ${styles.stats}`}>
              {stats.map((stat) => (
                <li key={stat.label} className={styles.stat}>
                  <p className={styles.statValue}>{stat.value}</p>
                  <p className={styles.statLabel}>{stat.label}</p>
                </li>
              ))}
            </ul>
          )}

          <div className={styles.areas}>
            <p className={styles.areasLabel}>{areas.label}</p>
            <ul className={styles.chips}>
              {areas.items.map((item) => (
                <li key={item}>
                  <Chip label={item} />
                </li>
              ))}
            </ul>
          </div>

          {(showMeetTeam || showJoinTeam) && (
            <div className={styles.buttons}>
              {showMeetTeam && (
                <Button href={buttons.meetFullTeam.href} variant="secondary" size="content" className={styles.button}>
                  {buttons.meetFullTeam.label}
                </Button>
              )}
              {showJoinTeam && (
                <Button href={buttons.joinTeam.href} variant="primary" size="content" className={styles.button}>
                  {buttons.joinTeam.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </ContentWrapper>
    </section>
  );
}
